import{R as r}from"./iframe-B9m2Iz7A.js";import{R as c}from"./zIndexSlice-FvTaWOHa.js";import{C as d}from"./ComposedChart-CS9sksx6.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BEr0-YTh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BDvvGxIx.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-Wrs5NIoK.js";import"./index-bQKS3wQi.js";import"./index-g2AztlRL.js";import"./RechartsWrapper-BjxGvtn_.js";import"./axisSelectors-H5phqgna.js";import"./polarAxisSelectors-C47qH3gO.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-B0-wO70p.js";import"./index-DOBQCFAu.js";import"./renderedTicksSlice-NtNct4c1.js";import"./index-B-xpGHNj.js";import"./fillDefinitions-lSV3dAwh.js";import"./CartesianChart-DEmm_dBl.js";import"./chartDataContext-Z54YJtwd.js";import"./CategoricalChart--Ix8CiH-.js";import"./getRadiusAndStrokeWidthFromDot-BLkIY3Dk.js";import"./Layer-B2dydQU4.js";import"./dataEntryStyles-C5Mrx4-O.js";import"./Label-Bxc6jaDQ.js";import"./Text-qotCEX6s.js";import"./ZIndexLayer-DAyIWMeP.js";import"./ActivePoints-4g8s5O0W.js";import"./Dot-zsD3f83X.js";import"./types-Ch8LlB0o.js";import"./activeStyles-DHVO37BV.js";import"./useAnimationId-BX8efTy9.js";import"./Symbols-BrjeQde4.js";import"./symbol-46650KDy.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BevHar7t.js";import"./ActiveShapeUtils-QxUZZH1N.js";import"./Curve-CyCcJ3kH.js";import"./step-VgklYUtt.js";import"./useZoomAwareAnimation-D-BPdXGE.js";import"./useEffectiveDataKey-fZjEMFyq.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
