import{R as r}from"./iframe-B4VaDLo7.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-DuKPlFMP.js";import{C as d}from"./CartesianGrid-B7L89um6.js";import{X as c}from"./XAxis--b8Ez9nY.js";import{Y as y}from"./YAxis-D_H5RAR_.js";import{S as h}from"./Scatter-Ba6266uS.js";import{E as e}from"./ErrorBar-BWEyprKt.js";import{T as u}from"./Tooltip-DB7bK7Ad.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-6gobJBhS.js";import"./zIndexSlice-Bazk8ZMh.js";import"./resolveDefaultProps-6Hri0rmP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-6WEJQ0Ak.js";import"./index-DFNh3km4.js";import"./index-Cmv5wrmC.js";import"./axisSelectors-Df4OKw-z.js";import"./polarAxisSelectors-DVrhcgKF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CHToGO6S.js";import"./index-p-9XVVvU.js";import"./renderedTicksSlice-B-5rRkbA.js";import"./index-CtlU75i6.js";import"./fillDefinitions-DmLcJXof.js";import"./CartesianChart-BCrTHizp.js";import"./chartDataContext-iHVBmXM2.js";import"./CategoricalChart-wla3esYU.js";import"./CartesianAxis-DNvPG37n.js";import"./tags-1ets24TJ.js";import"./Layer-CqRf6enH.js";import"./Text-DpXmF8v7.js";import"./ZIndexLayer-_yh5gUIz.js";import"./Label-B6aV7KtY.js";import"./types-NHnJbH7d.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-CZ505khy.js";import"./activeStyles-cMcUsuRo.js";import"./useAnimationId-BFssd95Z.js";import"./Curve-h_weDfID.js";import"./step-DQesIPKW.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CNoPcIZS.js";import"./Symbols-cNvqKZpS.js";import"./symbol-CmDu2cpo.js";import"./ActiveShapeUtils-DfxMDZs-.js";import"./ErrorBarContext-Dh3KFoxM.js";import"./SetGraphicalItem-CV67XRAC.js";import"./useEffectiveDataKey-AecVoexH.js";import"./CSSTransitionAnimate-CzTPjV2a.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BfGZEdDo.js";import"./Rectangle-YTjQ6djr.js";import"./Sector-oijkvWVp.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
