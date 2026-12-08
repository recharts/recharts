import{R as r}from"./iframe-BsA5CqBd.js";import{R as c}from"./zIndexSlice-CTZSpi5O.js";import{C as d}from"./ComposedChart-Doexkm7o.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DPk7gjbZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D0MGdvzl.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B_8Wiiux.js";import"./index-PunbISYg.js";import"./index-D0TQYY7T.js";import"./RechartsWrapper-Crxvf9tg.js";import"./axisSelectors-CReshegT.js";import"./polarAxisSelectors-Bdyzbo77.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B-lx83Er.js";import"./index-D5Xihwx6.js";import"./index-BIzYBGV9.js";import"./renderedTicksSlice-aPHagn_p.js";import"./index-CUhLLS6l.js";import"./fillDefinitions-mS04Aa88.js";import"./CartesianChart-CGtpD0iU.js";import"./chartDataContext-C40hO9Gt.js";import"./CategoricalChart-iNKXwlae.js";import"./getRadiusAndStrokeWidthFromDot-Cgb_ZLVh.js";import"./Layer-B48BI3jL.js";import"./dataEntryStyles-Cpzy94PD.js";import"./Label-D5k2RUrt.js";import"./Text-DA6eptO8.js";import"./ZIndexLayer-v9oHYZtO.js";import"./ActivePoints-TRt032LU.js";import"./Dot-Dlh4-uv3.js";import"./types-a5VdLqQm.js";import"./activeStyles-BqIozJbk.js";import"./useAnimationId-D6kfLwxh.js";import"./Symbols-SIMQor86.js";import"./symbol-DWOeKtWf.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BMTnOHVc.js";import"./ActiveShapeUtils-BtWY_F6n.js";import"./Curve-BGA6gQCq.js";import"./step-C0m9nBVz.js";import"./useZoomAwareAnimation-DW6r_wDx.js";import"./useEffectiveDataKey-DYSuUzVX.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
