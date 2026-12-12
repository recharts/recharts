import{R as r}from"./iframe-BXcSzLAx.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-EbztdybO.js";import{C as d}from"./CartesianGrid-Czu74ifn.js";import{X as c}from"./XAxis-S9ghhAcd.js";import{Y as y}from"./YAxis-XjYeifD0.js";import{S as h}from"./Scatter-CwaIs_5L.js";import{E as e}from"./ErrorBar-jPGgXG2-.js";import{T as u}from"./Tooltip-CI53LGcI.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CMhpovKc.js";import"./zIndexSlice-KMNx82eO.js";import"./resolveDefaultProps-CIWc_sqg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-3FCYqWZV.js";import"./index-DtqvAoe0.js";import"./index-CFRSLR7B.js";import"./axisSelectors-CxZrvSMu.js";import"./polarAxisSelectors-iIYYUGIV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D9_QSRIS.js";import"./index-M4MO1_k2.js";import"./renderedTicksSlice-CitusNkc.js";import"./index-CuvqjH0y.js";import"./fillDefinitions-u0M9in2P.js";import"./CartesianChart-CpTwbQXX.js";import"./chartDataContext-BgsfNlWQ.js";import"./CategoricalChart-BWjB8xj2.js";import"./CartesianAxis-nW3g4Afv.js";import"./tags-1ets24TJ.js";import"./Layer-FnykxLRU.js";import"./Text-BnxBw_RV.js";import"./ZIndexLayer-DdFQjJNs.js";import"./Label-47J30V5t.js";import"./types-vhLeJWxK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-CwJNzHGc.js";import"./activeStyles-DNpcMQ7V.js";import"./useAnimationId-DbBbv8xg.js";import"./Curve-CZ840USS.js";import"./step-CjClHh35.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DIcFvs4B.js";import"./Symbols-mrTZezqZ.js";import"./symbol-BDAaJlsq.js";import"./ActiveShapeUtils-DqR354C0.js";import"./ErrorBarContext-C-lk9DRY.js";import"./SetGraphicalItem-HrlZfT0o.js";import"./useEffectiveDataKey-C8Z73Jpj.js";import"./CSSTransitionAnimate-Cx2nv8ze.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BGNvgvpu.js";import"./Rectangle-DFchH5gE.js";import"./Sector-CA-7J7ny.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
