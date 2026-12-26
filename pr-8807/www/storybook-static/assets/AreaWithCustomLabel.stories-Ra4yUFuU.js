import{R as r}from"./iframe-DPQ5UBaw.js";import{R as c}from"./zIndexSlice-DXCU_Fn3.js";import{C as d}from"./ComposedChart-BNyADgYJ.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CgN2LGqE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CVX6tSIP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DWEqvRBW.js";import"./index-CO5jiiMp.js";import"./index-CqO1eV2R.js";import"./RechartsWrapper-CzCS7Yar.js";import"./axisSelectors-CX0fNggw.js";import"./polarAxisSelectors-D5Puj_mL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-vBNHdrgG.js";import"./index-Ca7flNpj.js";import"./renderedTicksSlice-DQnYPt9i.js";import"./index-3WrUrVsC.js";import"./fillDefinitions-DVQjpH28.js";import"./CartesianChart-BjQoDz29.js";import"./chartDataContext-B7Y5R9Km.js";import"./CategoricalChart-C9_7eLkd.js";import"./once-Cymp7K-m.js";import"./Layer-BlfzndS4.js";import"./dataEntryStyles-CtMjbwbT.js";import"./Label-B4wA1PLO.js";import"./Text-D3_qv3pN.js";import"./ZIndexLayer-8dw-uoz-.js";import"./ActivePoints-ClkDGegY.js";import"./Dot-CHLkp0Qf.js";import"./types-ULSKGxF_.js";import"./Symbols-DRob8xUD.js";import"./symbol-D7ICz3LP.js";import"./path-BBMZd4YL.js";import"./activeStyles-BF5tCKzr.js";import"./useAnimationId-MG0dWfhn.js";import"./SetGraphicalItem-jL-IIJjM.js";import"./useIsDotOffScreen-Bd5jZSph.js";import"./zoomAnimationRegistry-BCiP9tmH.js";import"./ActiveShapeUtils-qmj-rC6u.js";import"./Curve-B8LPUIyf.js";import"./step-2SblPhZ-.js";import"./useEffectiveDataKey-DXEV7-R-.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
