
package com.neuroscan.backend.entity;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "scan_history")
public class ScanHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "file_name", nullable = false)
    private String fileName;

    @Column(name = "model_name")
    private String modelName;

    @Column(name = "foreground_percentage", precision = 6, scale = 2)
    private BigDecimal foregroundPercentage;

    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "original_image")
    private String originalImage;

    @Column(name = "segmentation_mask")
    private String segmentationMask;

    @Column(name = "segmentation_overlay")
    private String segmentationOverlay;

    @Column(name = "saliency_heatmap")
    private String saliencyHeatmap;

    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY, optional = true)
    @JoinColumn(name = "user_id", nullable = true)
    private AppUser user;

    public Long getId() {
        return id;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public String getModelName() {
        return modelName;
    }

    public void setModelName(String modelName) {
        this.modelName = modelName;
    }

    public BigDecimal getForegroundPercentage() {
        return foregroundPercentage;
    }

    public void setForegroundPercentage(BigDecimal foregroundPercentage) {
        this.foregroundPercentage = foregroundPercentage;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public String getOriginalImage() {
        return originalImage;
    }

    public void setOriginalImage(String originalImage) {
        this.originalImage = originalImage;
    }

    public String getSegmentationMask() {
        return segmentationMask;
    }

    public void setSegmentationMask(String segmentationMask) {
        this.segmentationMask = segmentationMask;
    }

    public String getSegmentationOverlay() {
        return segmentationOverlay;
    }

    public void setSegmentationOverlay(String segmentationOverlay) {
        this.segmentationOverlay = segmentationOverlay;
    }

    public String getSaliencyHeatmap() {
        return saliencyHeatmap;
    }

    public void setSaliencyHeatmap(String saliencyHeatmap) {
        this.saliencyHeatmap = saliencyHeatmap;
    }

    public AppUser getUser() {
        return user;
    }

    public void setUser(AppUser user) {
        this.user = user;
    }
}
