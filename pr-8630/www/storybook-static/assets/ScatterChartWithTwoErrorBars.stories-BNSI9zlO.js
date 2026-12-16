import{R as r}from"./iframe-1e11vV5p.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-C7cmtSZl.js";import{C as d}from"./CartesianGrid-5f7ZzrSQ.js";import{X as c}from"./XAxis-CkgvADIq.js";import{Y as y}from"./YAxis-xkatJP-4.js";import{S as h}from"./Scatter-n7a010Bz.js";import{E as e}from"./ErrorBar-Kp6dkqUI.js";import{T as u}from"./Tooltip-CSSMcn61.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-5jzDtKuj.js";import"./zIndexSlice-rFvo2E1D.js";import"./resolveDefaultProps-DI_R2EkP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DEUH5P5M.js";import"./index-DNu5yY4L.js";import"./index-BYhYZVEo.js";import"./axisSelectors-DDN7KbDW.js";import"./polarAxisSelectors-ii9KxPFT.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C0DASCQo.js";import"./index-1wzRIb0H.js";import"./renderedTicksSlice-BPP43T8m.js";import"./index-C2kbPmuE.js";import"./fillDefinitions-Blt02Q5D.js";import"./CartesianChart-9NFy5oYC.js";import"./chartDataContext-_YAR3VwK.js";import"./CategoricalChart-CkjIT04H.js";import"./CartesianAxis-CD2QUa3X.js";import"./tags-1ets24TJ.js";import"./Layer-BuT6GNDu.js";import"./Text-EI2abP9K.js";import"./ZIndexLayer-B4AtOBlt.js";import"./Label-GtNzAOhP.js";import"./types-C8rFaOri.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-Co2BEJkW.js";import"./activeStyles-DTkgPncn.js";import"./useAnimationId-BM3_wscp.js";import"./Curve-FfxLL7BE.js";import"./step-wUaPeTjL.js";import"./path-BBMZd4YL.js";import"./tooltipContext-D6_sylnZ.js";import"./Symbols-BaZe2wAK.js";import"./symbol-Bfx3ZmSU.js";import"./ActiveShapeUtils-1mHfaY4z.js";import"./ErrorBarContext-D43sYYVK.js";import"./SetGraphicalItem-DAv6DhE2.js";import"./useEffectiveDataKey-DDOGJ3QC.js";import"./CSSTransitionAnimate-DMx-epFN.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BatkSkvb.js";import"./Rectangle-KhVNXcDJ.js";import"./Sector-D_oFB2bN.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
