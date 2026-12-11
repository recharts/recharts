import{R as r}from"./iframe-BM7weDHo.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-CALvPfvE.js";import{C as d}from"./CartesianGrid-DcoN7pnK.js";import{X as c}from"./XAxis-C-ExQ1Wv.js";import{Y as y}from"./YAxis-IO6Nzp4C.js";import{S as h}from"./Scatter-CSOXnoi5.js";import{E as e}from"./ErrorBar-BJVogiIg.js";import{T as u}from"./Tooltip-C5hJ8f9e.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-dRVjp4Gh.js";import"./zIndexSlice-D1FBxgv-.js";import"./resolveDefaultProps-DgEHPig9.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dc8_Cras.js";import"./index-iE6QB-Kl.js";import"./index-Ct1JNB_A.js";import"./axisSelectors-DyQKVVRg.js";import"./polarAxisSelectors-B82vuvR8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BV3rb3Ie.js";import"./index-OT8niHCP.js";import"./renderedTicksSlice-BWFRjKn-.js";import"./index-BglS5sx6.js";import"./fillDefinitions-SjiVHOJ3.js";import"./CartesianChart-Cf2fOKNh.js";import"./chartDataContext-Cpx_pVvf.js";import"./CategoricalChart-DeDf4oEQ.js";import"./CartesianAxis-CRxgDbos.js";import"./tags-1ets24TJ.js";import"./Layer-SwOfpa2j.js";import"./Text-DOnwSn6b.js";import"./ZIndexLayer-k2fyCudG.js";import"./Label-CSS3b677.js";import"./types-0SxcE29h.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-C0T4Q9jC.js";import"./activeStyles-CHr3ul7_.js";import"./useAnimationId-CNCF7V8J.js";import"./Curve-CkppEGg3.js";import"./step-CMEBagM9.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DuWBMNqT.js";import"./Symbols-B0gCESyj.js";import"./symbol-GyXTtW4R.js";import"./ActiveShapeUtils-CNZp0s79.js";import"./ErrorBarContext-AVCmo4LK.js";import"./SetGraphicalItem-CU6KGWXI.js";import"./useEffectiveDataKey-RtPU85lU.js";import"./CSSTransitionAnimate-IHUJCYkO.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BWf1-ERd.js";import"./Rectangle-CeR7POMQ.js";import"./Sector-BG_Kf1OT.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
