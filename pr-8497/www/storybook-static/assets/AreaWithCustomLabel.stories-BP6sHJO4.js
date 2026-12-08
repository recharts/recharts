import{R as r}from"./iframe-DGesmhLi.js";import{R as c}from"./zIndexSlice-WuNjvjek.js";import{C as d}from"./ComposedChart-BPncvIAe.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-D9qCpgd9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CEKtfOWH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DhIt5nlR.js";import"./index-hY8pduU5.js";import"./index-CEMfRbsx.js";import"./RechartsWrapper-C0jc85JR.js";import"./axisSelectors-CEpT93IM.js";import"./polarAxisSelectors-Dt-jj8ap.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bvmqcy9P.js";import"./index-CwRH-X28.js";import"./index-CpWqBKqt.js";import"./renderedTicksSlice-wvRQJYtr.js";import"./index-DpNCySaW.js";import"./fillDefinitions-CE5IcQMI.js";import"./CartesianChart-Y_f8yENe.js";import"./chartDataContext-DOrZuxrk.js";import"./CategoricalChart-nY6bCqlS.js";import"./getRadiusAndStrokeWidthFromDot-mTuaDtHz.js";import"./Layer-CPYZrzD6.js";import"./dataEntryStyles-rTX-_Dkp.js";import"./Label-LoCymn4l.js";import"./Text-BT8urEin.js";import"./ZIndexLayer-DomeMTFM.js";import"./ActivePoints-BaaJvc47.js";import"./Dot-B6xgGl_I.js";import"./types-jZYkQkaf.js";import"./activeStyles-B6Nt-Y1f.js";import"./useAnimationId-DHsBjQAD.js";import"./Symbols-B0oWqiWv.js";import"./symbol-CBox61pO.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-e65eUKz6.js";import"./ActiveShapeUtils-AFOwwj6S.js";import"./Curve-JUMG91ut.js";import"./step-Cu4ohVzv.js";import"./useZoomAwareAnimation-CVroMSoJ.js";import"./useEffectiveDataKey-B2XIFEPP.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
