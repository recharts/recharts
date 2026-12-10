import{R as r}from"./iframe-DS1fZYF6.js";import{R as c}from"./zIndexSlice-BeXbZeGj.js";import{C as d}from"./ComposedChart-DEDXnAxQ.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-dNzIKIbB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DOxrhL6E.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CyU3hPm5.js";import"./index-BN-r06z_.js";import"./index-BxwMzujP.js";import"./RechartsWrapper-CJU5Czwl.js";import"./axisSelectors-BQOheo3c.js";import"./polarAxisSelectors-DY-bnukm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BZ2PwgYA.js";import"./index-5sGqD_Pr.js";import"./renderedTicksSlice-BofJolw5.js";import"./index-DA1kX8uz.js";import"./fillDefinitions-ByTqjnTx.js";import"./CartesianChart-BLWRgeD2.js";import"./chartDataContext-DuhrhVf8.js";import"./CategoricalChart-l2tQF27M.js";import"./getRadiusAndStrokeWidthFromDot-DT8jewp0.js";import"./Layer-DqkZtvEx.js";import"./dataEntryStyles-PgKXvBks.js";import"./Label--l1UIQ2J.js";import"./Text-OtWBymkd.js";import"./ZIndexLayer-DO6K1oZd.js";import"./ActivePoints-DGnmgM1c.js";import"./Dot-R64criRa.js";import"./types-B6ZDUSVk.js";import"./activeStyles-z-7cDiqk.js";import"./useAnimationId-BypsWwwr.js";import"./Symbols-BRXcdJDJ.js";import"./symbol-BwDd_AQu.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DbCnH6yI.js";import"./ActiveShapeUtils-BqwbUyoQ.js";import"./Curve-BDxkGL-Y.js";import"./step-BXffZqAw.js";import"./useEffectiveDataKey-DGqIYHM2.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
