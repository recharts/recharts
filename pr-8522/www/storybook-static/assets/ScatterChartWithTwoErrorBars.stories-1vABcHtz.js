import{R as r}from"./iframe-_619MQoL.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-D5VryzQ_.js";import{C as d}from"./CartesianGrid-eJHU1WJw.js";import{X as c}from"./XAxis-CUDSmxNw.js";import{Y as y}from"./YAxis-FKTFlUWU.js";import{S as h}from"./Scatter-CxSGO26f.js";import{E as e}from"./ErrorBar-CY9HfJ2-.js";import{T as u}from"./Tooltip-DB7HqKTn.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Czj-l0AI.js";import"./zIndexSlice-0Wgro5qm.js";import"./resolveDefaultProps-d_X6_hOS.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-C0COx4mJ.js";import"./index-CRr2AWtG.js";import"./index-DgKbgq-F.js";import"./axisSelectors-T_MXp4xV.js";import"./polarAxisSelectors-B4N0xF4m.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DIPt0DqW.js";import"./index-Iy36wSVR.js";import"./renderedTicksSlice-CegbXE81.js";import"./index-Dfy78OoQ.js";import"./fillDefinitions-B74qvHkU.js";import"./CartesianChart-uqYxk8Pd.js";import"./chartDataContext-D-stDyLw.js";import"./CategoricalChart-COzx3kDq.js";import"./CartesianAxis-DgHzegCx.js";import"./Layer-Bc6a_8zS.js";import"./Text-YG_kA-y7.js";import"./ZIndexLayer-Vo5Vbenn.js";import"./Label-DTsnTEZW.js";import"./types-CbiWO33b.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-BEXId1m3.js";import"./activeStyles-f1P4Co38.js";import"./useAnimationId-dODg-PgW.js";import"./Curve-DPEHt6iV.js";import"./step-B6l83ptZ.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DqkQk306.js";import"./Symbols-D4nr887C.js";import"./symbol-C9Ml5zjg.js";import"./ActiveShapeUtils-3dmcFZ10.js";import"./ErrorBarContext-CkEQFzha.js";import"./SetGraphicalItem-wFzLArLf.js";import"./useEffectiveDataKey-lK0_sfzh.js";import"./useZoomAwareAnimation-DJ0-TxPX.js";import"./CSSTransitionAnimate-DwO2JQ57.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-YyaBYHvw.js";import"./Rectangle-DhSdXJOS.js";import"./Sector-elQ6Ic8Q.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
