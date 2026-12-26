import{R as r}from"./iframe-DDnBJdyt.js";import{R as c}from"./zIndexSlice-BZafZpXO.js";import{C as d}from"./ComposedChart-DXeL4ArX.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DBWwBaqu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Db3tlTJ7.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Cmq3eQcD.js";import"./index-DDeHtpXL.js";import"./index-C4SwMi78.js";import"./RechartsWrapper-CD4HEhsw.js";import"./axisSelectors-B913dJTT.js";import"./polarAxisSelectors-E5k9Tjjd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D5AeoFKi.js";import"./index-i_9K6O37.js";import"./renderedTicksSlice-B8M8u-2J.js";import"./index-D8HuYC4Z.js";import"./fillDefinitions-C8--sTLV.js";import"./CartesianChart-BeIs-PiH.js";import"./chartDataContext-B1Lz6mnZ.js";import"./CategoricalChart-DIiZQpWY.js";import"./once-Cymp7K-m.js";import"./Layer-DjeBJfUH.js";import"./dataEntryStyles-D-_hT1Xz.js";import"./Label-kZlu69Pg.js";import"./Text-zIzAReTy.js";import"./ZIndexLayer-BAsnRyH1.js";import"./ActivePoints-CHO-UNRm.js";import"./Dot-BO4iDfP8.js";import"./types-Dti_dhAI.js";import"./Symbols-D_--MT1G.js";import"./symbol-tAB85LL4.js";import"./path-BBMZd4YL.js";import"./activeStyles-CGSV1-_s.js";import"./useAnimationId-YR0IGV1q.js";import"./SetGraphicalItem-95iwNE9T.js";import"./useIsDotOffScreen-DCrWBP34.js";import"./ActiveShapeUtils-CDIG-M-7.js";import"./Curve-B4N2cm69.js";import"./step-CLq9zs3l.js";import"./useEffectiveDataKey-CgW-z5IC.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
