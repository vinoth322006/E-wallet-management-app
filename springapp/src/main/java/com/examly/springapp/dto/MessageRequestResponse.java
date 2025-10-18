package com.examly.springapp.dto;

public class MessageRequestResponse {
    private Long requestId;
    private boolean accept;

    public MessageRequestResponse() {}

    public MessageRequestResponse(Long requestId, boolean accept) {
        this.requestId = requestId;
        this.accept = accept;
    }

    public Long getRequestId() {
        return requestId;
    }

    public void setRequestId(Long requestId) {
        this.requestId = requestId;
    }

    public boolean isAccept() {
        return accept;
    }

    public void setAccept(boolean accept) {
        this.accept = accept;
    }
}