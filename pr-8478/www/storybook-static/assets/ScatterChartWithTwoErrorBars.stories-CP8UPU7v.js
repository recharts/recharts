import{R as r}from"./iframe-Rj1JtEmh.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-DEvV8CfA.js";import{S as p}from"./ScatterChart-DrDBRbaS.js";import{C as d}from"./CartesianGrid-CaesbQsv.js";import{X as c}from"./XAxis-C6WOXkh0.js";import{Y as y}from"./YAxis-BPM5clmt.js";import{S as h}from"./Scatter-CJi10Xl4.js";import{E as e}from"./ErrorBar-CjwHLsST.js";import{T as u}from"./Tooltip-Da_XzMVt.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-qkW0YLbB.js";import"./zIndexSlice-ceCWHOp9.js";import"./resolveDefaultProps-DOZkznpS.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Dnvq8dJX.js";import"./index-DX97U3Aa.js";import"./index-QdHlB42V.js";import"./axisSelectors-BtmZ5kQy.js";import"./polarAxisSelectors-DCdckXKh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BS9Da6Co.js";import"./index-BxyKiGOh.js";import"./index-CURfV8pF.js";import"./renderedTicksSlice-mhFboIBa.js";import"./index-DHhBJZGE.js";import"./fillDefinitions-DngMCX0i.js";import"./CartesianChart-BVynXdWy.js";import"./chartDataContext-p68pHrIM.js";import"./CategoricalChart-7mMy9zKA.js";import"./CartesianAxis-CHtTquIu.js";import"./Layer-BzsXRM-X.js";import"./Text-CPxqMXT_.js";import"./ZIndexLayer-CFoVvSyw.js";import"./Label-DbttauHL.js";import"./types-FRrvCNoX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-CkvOOdG_.js";import"./activeStyles-DJG13_cb.js";import"./useAnimationId-R-Dec-Xv.js";import"./Curve-NKaU1si9.js";import"./step-BDcFsEei.js";import"./path-BBMZd4YL.js";import"./tooltipContext-BQFTA3bu.js";import"./Symbols-BJMzmucG.js";import"./symbol-Tm5qnoWs.js";import"./ActiveShapeUtils-DOKoWIYH.js";import"./ErrorBarContext-CC0kAHVZ.js";import"./SetGraphicalItem-CmlCQrHu.js";import"./useEffectiveDataKey-DOiqxcZY.js";import"./useZoomAwareAnimation-BdJxTk47.js";import"./CSSTransitionAnimate-DmJgO4HB.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-CuyslrrH.js";import"./uniqBy-OCBhpgmW.js";import"./iteratee-BiCypTx6.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DBhZyptm.js";import"./Rectangle-DaJ8Y9JF.js";import"./Sector-BgwfZfbs.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
