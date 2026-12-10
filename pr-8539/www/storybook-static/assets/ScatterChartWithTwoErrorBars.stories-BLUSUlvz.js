import{R as r}from"./iframe-CHQYOZhB.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-OpIHgdjt.js";import{C as d}from"./CartesianGrid-BdAxoidp.js";import{X as c}from"./XAxis-BEL3RkR5.js";import{Y as y}from"./YAxis-fJ1IrP1r.js";import{S as h}from"./Scatter-uRAXucWx.js";import{E as e}from"./ErrorBar-PZDdOlUN.js";import{T as u}from"./Tooltip-DUJqGAsY.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DDSrr1to.js";import"./zIndexSlice-DYwvyUJ9.js";import"./resolveDefaultProps-BSAmY9P5.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DQ1BRsQ8.js";import"./index-C5RyAP1m.js";import"./index-_AC1cgI0.js";import"./axisSelectors-DiUNeKBY.js";import"./polarAxisSelectors-CZWMlBbD.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-a_EfKxQc.js";import"./index-D5V4FQqy.js";import"./renderedTicksSlice-DwqehTJc.js";import"./index-BP0MHMpF.js";import"./fillDefinitions-w-nhoJ-g.js";import"./CartesianChart-DrFfOh32.js";import"./chartDataContext-CNw7zgIn.js";import"./CategoricalChart-C0XhcWcE.js";import"./CartesianAxis-D_jCvz0S.js";import"./tags-1ets24TJ.js";import"./Layer-BLrcE7t7.js";import"./Text-C5VEx6IU.js";import"./ZIndexLayer-D7Mr74e8.js";import"./Label-CcbpBu04.js";import"./types-DUHJoVvR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-B5XmDzV4.js";import"./activeStyles-B2oUy4HP.js";import"./useAnimationId-DGkpPcY6.js";import"./Curve-BnuVu8BJ.js";import"./step-BIWBC6-w.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CaRHCNAQ.js";import"./Symbols-BoLUGCZd.js";import"./symbol-ASjWEMxh.js";import"./ActiveShapeUtils-DcroZtMY.js";import"./ErrorBarContext-9sxaDoXt.js";import"./SetGraphicalItem-C6YiEFyx.js";import"./useEffectiveDataKey-Cl-pRJ7R.js";import"./CSSTransitionAnimate-D3E1d29a.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BMZuxG3p.js";import"./Rectangle-DwYPFE1p.js";import"./Sector-BbNh3suq.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
