import{R as r}from"./iframe-ssB97VFy.js";import{R as c}from"./zIndexSlice-BkO4yXRr.js";import{C as d}from"./ComposedChart-dXAu67fD.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-zUcHJllI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DcB6GwQ6.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Ds3ReRGE.js";import"./index-Bsi0CGWt.js";import"./index-Gd4s83dS.js";import"./RechartsWrapper-qpoBbeFm.js";import"./axisSelectors-B0pxib0x.js";import"./polarAxisSelectors-yumvlOGB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CLxxagxu.js";import"./index-CW4bITkp.js";import"./index-D7LyjAzI.js";import"./renderedTicksSlice-BWDMZWGR.js";import"./index-B0XWVeAJ.js";import"./fillDefinitions-CH-m7UPh.js";import"./CartesianChart-DS-UIAog.js";import"./chartDataContext-C04wYlJL.js";import"./CategoricalChart-Dh8e4vAZ.js";import"./getRadiusAndStrokeWidthFromDot-m3CWnTkh.js";import"./Layer-D_lzSiMM.js";import"./dataEntryStyles-CVmW7y1P.js";import"./Label-qRv1ypnL.js";import"./Text-E0iqMDcP.js";import"./ZIndexLayer-BuQWJSVb.js";import"./ActivePoints-BFhNfsRA.js";import"./Dot-C26fYuiT.js";import"./types-z0NGm46m.js";import"./activeStyles-QTzZtqU-.js";import"./useAnimationId-70lPX6YO.js";import"./Symbols-D_2zklx5.js";import"./symbol-CQ1aJk3H.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-81L1GKna.js";import"./ActiveShapeUtils-7rjTbeaE.js";import"./Curve-DXB4rF10.js";import"./step-C-eDu2Lk.js";import"./useZoomAwareAnimation-C-dun3rJ.js";import"./useEffectiveDataKey-BoqzQC4u.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
