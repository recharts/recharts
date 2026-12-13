import{R as r}from"./iframe-Cb7Mkq8W.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-DrVMiA-S.js";import{C as d}from"./CartesianGrid-GMyALmDG.js";import{X as c}from"./XAxis-CV7Ry7OF.js";import{Y as y}from"./YAxis-DHDfeuvu.js";import{S as h}from"./Scatter-DeSRRS-T.js";import{E as e}from"./ErrorBar-CozXxdAa.js";import{T as u}from"./Tooltip-C25aoSJY.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BNJd9SbC.js";import"./zIndexSlice-CSdoaVBT.js";import"./resolveDefaultProps-DQUJPKbh.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-RzOBsbd6.js";import"./index-4ebFy11q.js";import"./index-Df8Cga2D.js";import"./axisSelectors-Ca3xpnbC.js";import"./polarAxisSelectors-Dj3lkON6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dl2r2U76.js";import"./index-CzXc9h0Q.js";import"./renderedTicksSlice-f4t3V7lb.js";import"./index-CqVTJMMM.js";import"./fillDefinitions-0_wYJQ-t.js";import"./CartesianChart-Dyz63vFW.js";import"./chartDataContext-BpP08VEj.js";import"./CategoricalChart-MzBhXYoN.js";import"./CartesianAxis-BXae1ZIK.js";import"./tags-1ets24TJ.js";import"./Layer-DYmH3SPx.js";import"./Text-BmZlxIld.js";import"./ZIndexLayer-BngsCIi7.js";import"./Label-CfSAUQrN.js";import"./types-BI3mHa-Q.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-2SxaZEI8.js";import"./activeStyles-m3BkcTfe.js";import"./useAnimationId-BYlZf0Xd.js";import"./Curve-DD9n-VC_.js";import"./step-Vzv9zZsc.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DsoFzgB2.js";import"./Symbols-q9xsgStS.js";import"./symbol-d2D90S5G.js";import"./ActiveShapeUtils-CIXaYPh1.js";import"./ErrorBarContext-BgRI_nYC.js";import"./SetGraphicalItem-DbB9wu3p.js";import"./useEffectiveDataKey-BeRiDmfQ.js";import"./CSSTransitionAnimate-CeTe3fnf.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BFhSKikE.js";import"./Rectangle-BwNxBQVP.js";import"./Sector-CjZ8Sxmt.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
