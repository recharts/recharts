import{R as r}from"./iframe-DVHNH_9t.js";import{R as c}from"./zIndexSlice-DjKaxuLr.js";import{C as d}from"./ComposedChart-CH_17MTX.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CAWm8zZw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CArz_tjw.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dal9RDNK.js";import"./index-DttaZbKy.js";import"./index-ourwjRFB.js";import"./RechartsWrapper-D5afEVSc.js";import"./axisSelectors-O8bzzVMi.js";import"./viewport-BUUV-fzw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CNMSNhvD.js";import"./index-BXYvuTJ-.js";import"./renderedTicksSlice-B75rcGpx.js";import"./index-BwessGsk.js";import"./fillDefinitions-DLjZ4D9_.js";import"./CartesianChart-CxSvN8VV.js";import"./chartDataContext-BkGaf-TV.js";import"./CategoricalChart-CJpY9W2a.js";import"./once-Cymp7K-m.js";import"./Layer-lp1fsi48.js";import"./dataEntryStyles-BosyEFUi.js";import"./Label-CBF_DNlt.js";import"./Text-57LUGmIy.js";import"./ZIndexLayer-BCa_z_yn.js";import"./ActivePoints-IipZOLwZ.js";import"./Dot-CsopHNvu.js";import"./types-BJLW_rzL.js";import"./Symbols-DD-r6ro7.js";import"./symbol-CHbj-WqO.js";import"./path-BBMZd4YL.js";import"./activeStyles-B0QJjdw1.js";import"./useAnimationId-BKXvFxxC.js";import"./SetGraphicalItem-TVWNw0dQ.js";import"./useIsDotOffScreen-D7GSXDb6.js";import"./zoomAnimationRegistry-q9ChwoZM.js";import"./ActiveShapeUtils-CcPiBZik.js";import"./Curve-CbG53i1p.js";import"./step-1QL6u4wZ.js";import"./useEffectiveDataKey-DKysoTwp.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,st as __namedExportsOrder,pt as default};
