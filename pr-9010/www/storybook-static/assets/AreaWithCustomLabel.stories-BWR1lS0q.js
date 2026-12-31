import{R as r}from"./iframe-j5n-ak9P.js";import{R as c}from"./zIndexSlice-D2n8CObK.js";import{C as d}from"./ComposedChart-CUYW2mVB.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BN19aV9u.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvv4D0o9.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CUW6cEsC.js";import"./index-DQcmNSVg.js";import"./index-8XruwyLN.js";import"./RechartsWrapper-Bs5QDBv3.js";import"./axisSelectors-Xt7VOpWZ.js";import"./viewport-8JQ8Fcij.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-z_Z7oGU5.js";import"./index-DWIrUoCq.js";import"./renderedTicksSlice-DApC_M6d.js";import"./index-D7termeg.js";import"./fillDefinitions-DrfLNtVO.js";import"./CartesianChart-Dop_GBHj.js";import"./chartDataContext-MXTVVFKB.js";import"./CategoricalChart-C74Foe9t.js";import"./once-Cymp7K-m.js";import"./Layer-C5OIJZfB.js";import"./dataEntryStyles-CkFgg4qA.js";import"./Label-bLvmB8OI.js";import"./Text-CzD7_MoZ.js";import"./ZIndexLayer-DESt4Aik.js";import"./ActivePoints-DDYx1ivQ.js";import"./Dot-Dx_1VoSj.js";import"./types-DZYYsXib.js";import"./Symbols-BFdBgD3x.js";import"./symbol-B5GTFl1l.js";import"./path-BBMZd4YL.js";import"./activeStyles-BDmvPcGm.js";import"./useAnimationId-dkHgVeLE.js";import"./SetGraphicalItem-C1HkTZ6i.js";import"./useIsDotOffScreen-Skh6yMkX.js";import"./zoomAnimationRegistry-B0UNVgVE.js";import"./ActiveShapeUtils-5eMEx_FC.js";import"./Curve-BHNGQ49Q.js";import"./step-DAb5xyMN.js";import"./useEffectiveDataKey-DK_apZri.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
