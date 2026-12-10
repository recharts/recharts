import{R as r}from"./iframe-DS1fZYF6.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-CKEdV4xo.js";import{C as d}from"./CartesianGrid-CsTR51p2.js";import{X as c}from"./XAxis-B71-i0lc.js";import{Y as y}from"./YAxis-DSt__zlr.js";import{S as h}from"./Scatter-udKDdJK-.js";import{E as e}from"./ErrorBar-Bfw27G2I.js";import{T as u}from"./Tooltip-C7oMCrLt.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CJU5Czwl.js";import"./zIndexSlice-BeXbZeGj.js";import"./resolveDefaultProps-DOxrhL6E.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CyU3hPm5.js";import"./index-BN-r06z_.js";import"./index-BxwMzujP.js";import"./axisSelectors-BQOheo3c.js";import"./polarAxisSelectors-DY-bnukm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BZ2PwgYA.js";import"./index-5sGqD_Pr.js";import"./renderedTicksSlice-BofJolw5.js";import"./index-DA1kX8uz.js";import"./fillDefinitions-ByTqjnTx.js";import"./CartesianChart-BLWRgeD2.js";import"./chartDataContext-DuhrhVf8.js";import"./CategoricalChart-l2tQF27M.js";import"./CartesianAxis-CZ4zlsyU.js";import"./tags-1ets24TJ.js";import"./Layer-DqkZtvEx.js";import"./Text-OtWBymkd.js";import"./ZIndexLayer-DO6K1oZd.js";import"./Label--l1UIQ2J.js";import"./types-B6ZDUSVk.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-PgKXvBks.js";import"./activeStyles-z-7cDiqk.js";import"./useAnimationId-BypsWwwr.js";import"./Curve-BDxkGL-Y.js";import"./step-BXffZqAw.js";import"./path-BBMZd4YL.js";import"./tooltipContext-D3wGIlop.js";import"./Symbols-BRXcdJDJ.js";import"./symbol-BwDd_AQu.js";import"./ActiveShapeUtils-BqwbUyoQ.js";import"./ErrorBarContext-plvCjCr6.js";import"./SetGraphicalItem-DbCnH6yI.js";import"./useEffectiveDataKey-DGqIYHM2.js";import"./CSSTransitionAnimate-Dw5ICCei.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BiXWszls.js";import"./Rectangle-B5hr9-ZW.js";import"./Sector-DcHE7r-g.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: (args: Args) => {
    const data = [{
      x: 100,
      y: 200,
      errorY: 30,
      errorX: 30
    }, {
      x: 120,
      y: 100,
      errorY: [500, 30],
      errorX: [200, 30]
    }, {
      x: 170,
      y: 300,
      errorY: [10, 20],
      errorX: 20
    }, {
      x: 140,
      y: 250,
      errorY: 30,
      errorX: 20
    }, {
      x: 150,
      y: 400,
      errorY: [20, 300],
      errorX: 30
    }, {
      x: 110,
      y: 280,
      errorY: 40,
      errorX: 40
    }];
    return <ScatterChart width={400} height={400} margin={{
      top: 20,
      right: 20,
      bottom: 20,
      left: 20
    }} layout={args.layout}>
        <CartesianGrid />
        <XAxis type="number" dataKey="x" name="stature" unit="cm" allowDataOverflow={args.allowDataOverflow} />
        <YAxis type="number" dataKey="y" name="weight" unit="kg" allowDataOverflow={args.allowDataOverflow} />
        <Scatter name="A school" data={data} fill="blue">
          {/* This ErrorBar does render, but it does not extend the domain of XAxis unfortunately */}
          <ErrorBar dataKey="errorX" width={2} strokeWidth={3} stroke="green" direction="x" />
          <ErrorBar dataKey="errorY" width={4} strokeWidth={2} stroke="red" direction="y" />
        </Scatter>
        <Tooltip cursor={{
        strokeDasharray: '3 3'
      }} />
      </ScatterChart>;
  },
  args: getStoryArgsFromArgsTypesObject(ScatterChartArgs),
  parameters: {
    controls: {
      include: ['layout', 'allowDataOverflow']
    }
  }
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Xr as __namedExportsOrder,Er as default};
