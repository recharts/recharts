import{R as r}from"./iframe-cfXf34DH.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-Swog3-tO.js";import{S as p}from"./ScatterChart-Dr1nT5ah.js";import{C as d}from"./CartesianGrid-BHKSJMqK.js";import{X as c}from"./XAxis-yQNuzLC_.js";import{Y as y}from"./YAxis-CTLk6JV3.js";import{S as h}from"./Scatter-BfwvQIxJ.js";import{E as e}from"./ErrorBar-Bopi01My.js";import{T as u}from"./Tooltip-BYiCTjoa.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CgsKdOqN.js";import"./zIndexSlice-B2K6Az4H.js";import"./resolveDefaultProps-CmNN-JDB.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B5MMgn46.js";import"./index-Cet5XJi0.js";import"./index-DJWpyWfD.js";import"./axisSelectors-DwTGNerh.js";import"./polarAxisSelectors-Ij2nHsLp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-4eRiPiZm.js";import"./index-CnUGVncs.js";import"./index-BtdtwX8E.js";import"./renderedTicksSlice-xLWAMBBT.js";import"./index-cHOTRa71.js";import"./fillDefinitions-CzSjeYJU.js";import"./CartesianChart-CoPowIr0.js";import"./chartDataContext-CRhsaI1Q.js";import"./CategoricalChart-B7JtOdWb.js";import"./CartesianAxis-BPjNG-PL.js";import"./Layer-W8iqyjF8.js";import"./Text-C-r00mcG.js";import"./ZIndexLayer-D6DtRyp7.js";import"./Label-D3XCo9Qu.js";import"./types-BevJxTxm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-B0XxBCef.js";import"./activeStyles-79tXKRH6.js";import"./useAnimationId-CX5rWjHS.js";import"./Curve-DsVP91V9.js";import"./step-DR8npLlW.js";import"./path-BBMZd4YL.js";import"./tooltipContext-fD27sUO-.js";import"./Symbols-89AZcgqL.js";import"./symbol-BhTYskvZ.js";import"./ActiveShapeUtils-xzQkNYpt.js";import"./ErrorBarContext-C7Fny18E.js";import"./SetGraphicalItem-Dv8AzFS7.js";import"./useEffectiveDataKey-BOH1ZbzN.js";import"./useZoomAwareAnimation-c4lzS-p7.js";import"./CSSTransitionAnimate-BN8IiWvV.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-jlB6OyfI.js";import"./uniqBy-DDcNupk3.js";import"./iteratee-Bk8kqBBy.js";import"./isArguments-D_mRQkS-.js";import"./Cross-CBZIPI-A.js";import"./Rectangle-PqjcKZxR.js";import"./Sector-CdjTvvDn.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Sr as __namedExportsOrder,Ar as default};
