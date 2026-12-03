import{R as r}from"./iframe-Dem6403D.js";import{R as c}from"./zIndexSlice-ChSa_LWU.js";import{C as d}from"./ComposedChart-DDQ4Fucp.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BRidYjMZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-g7ahW8JC.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D9WW1nuK.js";import"./index-CI2v-OHi.js";import"./index-C8kYWl08.js";import"./RechartsWrapper-DWiBkmNT.js";import"./axisSelectors-BL9j1q_s.js";import"./polarAxisSelectors-BaYZz0Db.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-WYb3Gpzc.js";import"./index-DOOqjhir.js";import"./index-oNHOIOQ3.js";import"./renderedTicksSlice-BZ-M56u2.js";import"./index-BGsw0Ftv.js";import"./fillDefinitions-DuiUWmO_.js";import"./CartesianChart-BmLE9-Ti.js";import"./chartDataContext-CrgErRNV.js";import"./CategoricalChart-94EyDXjC.js";import"./getRadiusAndStrokeWidthFromDot-BGdqpji8.js";import"./Layer-dci7yhTV.js";import"./dataEntryStyles-Bf_o_Lvy.js";import"./Label-D96q3lPa.js";import"./Text-Cj8MWPZB.js";import"./ZIndexLayer-BA0RwsFF.js";import"./ActivePoints-ZD71mj8R.js";import"./Dot-CHGhG36m.js";import"./types-DJvVr2ik.js";import"./activeStyles-AdWc23uf.js";import"./useAnimationId-BDxQsmUM.js";import"./Symbols-Ctjo-RcK.js";import"./symbol-CGY4fIb_.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem--iEs8k3Q.js";import"./ActiveShapeUtils-DXEY5ZCy.js";import"./Curve-BbMiM8gc.js";import"./step-Cqfnifg7.js";import"./useZoomAwareAnimation-CTs8iXaN.js";import"./useEffectiveDataKey-DmcEubSk.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
