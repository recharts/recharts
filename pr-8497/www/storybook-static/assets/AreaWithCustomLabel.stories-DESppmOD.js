import{R as r}from"./iframe-9dimDRbs.js";import{R as c}from"./zIndexSlice-CA52WGCM.js";import{C as d}from"./ComposedChart-CdArQhYe.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-COXrWSCI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BZQcNEp_.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-WucTIvFS.js";import"./index-DqxT69DU.js";import"./index-BWZU5y1p.js";import"./RechartsWrapper-PIHj1eKH.js";import"./axisSelectors-Dv_RMi7D.js";import"./polarAxisSelectors-CUOHaukS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DDnCjfm7.js";import"./index-JH9eFS48.js";import"./index-B8BKS_R7.js";import"./renderedTicksSlice-DynDjm_6.js";import"./index-VIR2RY1v.js";import"./fillDefinitions-22Eepq5d.js";import"./CartesianChart-BaVZPph9.js";import"./chartDataContext-D37zcvdO.js";import"./CategoricalChart-9WF0woqc.js";import"./getRadiusAndStrokeWidthFromDot-DtkCC_Rq.js";import"./Layer-CGb1Oe4R.js";import"./dataEntryStyles-B-kQefHO.js";import"./Label-S0vx2FEe.js";import"./Text-BApyLlaL.js";import"./ZIndexLayer-3W01pfce.js";import"./ActivePoints-B2mRqbFZ.js";import"./Dot-DjctHpkj.js";import"./types-Bs-PbNKN.js";import"./activeStyles-C35eZFll.js";import"./useAnimationId-CzFlcZg8.js";import"./Symbols-DyHYLF0v.js";import"./symbol-Ct_kXecO.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DWzlLDtC.js";import"./ActiveShapeUtils-D1I1WOfB.js";import"./Curve-DXztL6Hy.js";import"./step-BNKJ9g7I.js";import"./useZoomAwareAnimation-q8aUBeoU.js";import"./useEffectiveDataKey-DgH2wrFm.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
