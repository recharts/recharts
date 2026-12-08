import{R as r}from"./iframe-CGs80pCS.js";import{R as c}from"./zIndexSlice-DEyeiDMi.js";import{C as d}from"./ComposedChart-BZBFZTS5.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Bjq5BInR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-swxVbM46.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CDjQbCRi.js";import"./index-BtDHKgZB.js";import"./index-CvRUdXvH.js";import"./RechartsWrapper-BIGuByqD.js";import"./axisSelectors-DJCFMj8s.js";import"./polarAxisSelectors-DKl4gruQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BohpNmMC.js";import"./index-BuRYu_Fl.js";import"./index-BUv11hwR.js";import"./renderedTicksSlice-CTtSFtfd.js";import"./index-C0v2GYE6.js";import"./fillDefinitions-qROIicZH.js";import"./CartesianChart-rPxH_WTd.js";import"./chartDataContext-lb52kDsO.js";import"./CategoricalChart-B5XVdtyH.js";import"./getRadiusAndStrokeWidthFromDot-SPkJrp1_.js";import"./Layer-DEw5ZKEv.js";import"./dataEntryStyles-C7RTP3VC.js";import"./Label-BpPoOZgK.js";import"./Text-CEUpqOog.js";import"./ZIndexLayer-DKL_NVIm.js";import"./ActivePoints-CNrS4Du9.js";import"./Dot-djFbJuav.js";import"./types-BH2OR6Ix.js";import"./activeStyles-DLwuS5s5.js";import"./useAnimationId-D-47MHs4.js";import"./Symbols-DAn-2NDT.js";import"./symbol-DtqeRBwF.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DBc8ut8w.js";import"./ActiveShapeUtils-Ck5sLF94.js";import"./Curve-Wq00fG0Q.js";import"./step-CP2p-reP.js";import"./useZoomAwareAnimation-Bt821auy.js";import"./useEffectiveDataKey-BWsFaNIW.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,pt as __namedExportsOrder,at as default};
