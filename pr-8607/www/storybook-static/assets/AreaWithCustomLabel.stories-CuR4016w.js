import{R as r}from"./iframe-CnhN_5Xg.js";import{R as c}from"./zIndexSlice-BsKkINyr.js";import{C as d}from"./ComposedChart-B5jj9cTf.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CoaXF1G5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DWkWozCC.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B31zEYFx.js";import"./index-BESi7sOk.js";import"./index-2mTxyYSm.js";import"./RechartsWrapper-xPu1lHPj.js";import"./axisSelectors-ButnN98w.js";import"./polarAxisSelectors-BRZWh1xf.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BQjZQXDD.js";import"./index-CiNjHGtd.js";import"./renderedTicksSlice-CuI8xRq-.js";import"./index-pYqBHdqJ.js";import"./fillDefinitions-4IrlDpVJ.js";import"./CartesianChart-DAT6WwVc.js";import"./chartDataContext-Brp59_M1.js";import"./CategoricalChart-DWYEOFVU.js";import"./getRadiusAndStrokeWidthFromDot-CqZjmW-5.js";import"./Layer-C7EuXWXQ.js";import"./dataEntryStyles-CTkbgciJ.js";import"./Label-DrGot7gW.js";import"./Text-D-lYkozA.js";import"./ZIndexLayer-BYJMKNHu.js";import"./ActivePoints-DEFsRJA1.js";import"./Dot-DAEtnOHq.js";import"./types-BKpH7ibE.js";import"./activeStyles-DTUC_KKJ.js";import"./useAnimationId-3lcmebvr.js";import"./Symbols-BIn4JGNQ.js";import"./symbol-BwO-c_fw.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-KPW2_YVO.js";import"./ActiveShapeUtils-C6-x9pdd.js";import"./Curve-DHqPinXs.js";import"./step-DYoO2tAu.js";import"./useEffectiveDataKey-Cl1nu732.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,mt as __namedExportsOrder,at as default};
