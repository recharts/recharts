import{R as r}from"./iframe-Cvb-7qmV.js";import{R as c}from"./zIndexSlice-5C_LEdbX.js";import{C as d}from"./ComposedChart-CgejK_xq.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-ro4kitcb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B1H2il2N.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-sqfWwUEV.js";import"./index-BcnPUqUK.js";import"./index-BdgYbvtw.js";import"./RechartsWrapper-CgJnzxEa.js";import"./axisSelectors-ClBiNkeQ.js";import"./viewport-Pifz1nkw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BdWepkKW.js";import"./index-BmcFgcvE.js";import"./renderedTicksSlice-CFwhKV3Q.js";import"./index-9vcxrw3z.js";import"./fillDefinitions-Cwkhc3dw.js";import"./CartesianChart-BD4PIoFF.js";import"./chartDataContext-faYvzpBu.js";import"./CategoricalChart-DPCeU0Bt.js";import"./once-Cymp7K-m.js";import"./Layer-B96gTxtW.js";import"./dataEntryStyles-vh27zNGZ.js";import"./Label-4jteheQD.js";import"./Text-BEyNjL1l.js";import"./ZIndexLayer-CUVWB4SS.js";import"./ActivePoints-Br2Cr6L9.js";import"./Dot-sxtp_11h.js";import"./types-BzGiUGqG.js";import"./Symbols-CUYWH5BT.js";import"./symbol-Dx197Z3K.js";import"./path-BBMZd4YL.js";import"./activeStyles-CziqO8X6.js";import"./useAnimationId-DcVKBMHE.js";import"./SetGraphicalItem-5Mgj02sM.js";import"./useIsDotOffScreen-DAqXRj28.js";import"./zoomAnimationRegistry-BgGeg-EW.js";import"./ActiveShapeUtils-DkaIF8Tc.js";import"./Curve-CZsStuno.js";import"./step-DFsV82JI.js";import"./useEffectiveDataKey-CfnHfOlZ.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
