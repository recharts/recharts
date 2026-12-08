import{R as r}from"./iframe-BY-iREL8.js";import{R as c}from"./zIndexSlice-DWJwVw3x.js";import{C as d}from"./ComposedChart-_W1BRvXr.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Cr-rV33R.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_v_fIZB.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DsWzmxjJ.js";import"./index-D1TVccWr.js";import"./index-BwxvpEs-.js";import"./RechartsWrapper-CVSSc6go.js";import"./axisSelectors-DKxacYqX.js";import"./polarAxisSelectors-it8dXnl7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ChUVg4ZN.js";import"./index-Bs7uQamf.js";import"./index-lkmwGu-q.js";import"./renderedTicksSlice-xitdyvdR.js";import"./index-DCLVyw2F.js";import"./fillDefinitions-WNOz3HcK.js";import"./CartesianChart-DI3ayuUf.js";import"./chartDataContext-BBdhu34f.js";import"./CategoricalChart-BJKGKOmi.js";import"./getRadiusAndStrokeWidthFromDot-Dca651Th.js";import"./Layer-CV7l8J0l.js";import"./dataEntryStyles-C2iRDb4X.js";import"./Label-3s5u3DKH.js";import"./Text-CoG881tD.js";import"./ZIndexLayer-WXrNRI4J.js";import"./ActivePoints-BV_Vfv3d.js";import"./Dot-D3P_1waQ.js";import"./types-CDyfbEas.js";import"./activeStyles-C1_ayVYl.js";import"./useAnimationId-CclqBAIZ.js";import"./Symbols-BcYxK7Qo.js";import"./symbol-CK_dTTBU.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-c8D51SkF.js";import"./ActiveShapeUtils-HR8S_f_j.js";import"./Curve-DaqILGpI.js";import"./step-BhfNkSpL.js";import"./useZoomAwareAnimation-BSbleA2W.js";import"./useEffectiveDataKey-vfvgQa3d.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
