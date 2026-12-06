import{R as r}from"./iframe-DKMGBKFl.js";import{R as c}from"./zIndexSlice-BlsZgMjd.js";import{C as d}from"./ComposedChart-OSPEAB8l.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-B6IJhpky.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-7WGD5vlO.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-vVkjFjVU.js";import"./index-ClYYZqn9.js";import"./index-Bl8xjZrp.js";import"./RechartsWrapper-BTrG7XLY.js";import"./axisSelectors-DgrAEGTT.js";import"./polarAxisSelectors-CpJD2XBZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6HtGRqq.js";import"./index-DQUAPoms.js";import"./index-B9D8XdW9.js";import"./renderedTicksSlice-BQmA5qmF.js";import"./index-Cb6FffXQ.js";import"./fillDefinitions-CbZK-S98.js";import"./CartesianChart-CXzFcM0C.js";import"./chartDataContext-Bc53rWs8.js";import"./CategoricalChart-Bvwv-0Kj.js";import"./getRadiusAndStrokeWidthFromDot-1E6ty559.js";import"./Layer-D1WZwaEv.js";import"./dataEntryStyles-WNo3rvZC.js";import"./Label-DUyF6m7m.js";import"./Text-PGrFxuVK.js";import"./ZIndexLayer-Baet8OZ8.js";import"./ActivePoints-Cscslpkf.js";import"./Dot-D9OiJPXY.js";import"./types-Ctzc-WQt.js";import"./activeStyles-ChlP-lQM.js";import"./useAnimationId-1o6HbQyU.js";import"./Symbols-Ds2djPhs.js";import"./symbol-CIQ-2CpU.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-D9WLFsyE.js";import"./ActiveShapeUtils-DTY9OunA.js";import"./Curve-BajXNJDX.js";import"./step--6J_-lLj.js";import"./useZoomAwareAnimation-CuOdJ8ww.js";import"./useEffectiveDataKey-CkEaZ-Lo.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
