import{R as r}from"./iframe-xSamMAt2.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-ES4qJMzI.js";import{S as p}from"./ScatterChart-BJvGi99L.js";import{C as d}from"./CartesianGrid-B4aimlQm.js";import{X as c}from"./XAxis-BWXm8WcY.js";import{Y as y}from"./YAxis-5PmpudOZ.js";import{S as h}from"./Scatter-hmU1PHin.js";import{E as e}from"./ErrorBar-CLM510vm.js";import{T as u}from"./Tooltip-DZsyM_AL.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D6nDSK0V.js";import"./zIndexSlice-B6D6nz-k.js";import"./resolveDefaultProps-CtACSbDX.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CSe0YdrT.js";import"./index-BzYhw7Lt.js";import"./index-CWLdq_UW.js";import"./axisSelectors-DpYndHRi.js";import"./polarAxisSelectors-YAUNslfK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DFzsg-L-.js";import"./index-CEUvqRlK.js";import"./index-COYBghZ-.js";import"./renderedTicksSlice-CDedQplA.js";import"./index-l1LLXQv5.js";import"./fillDefinitions-DCVd5027.js";import"./CartesianChart-DeImSvwo.js";import"./chartDataContext-Cw90ouW-.js";import"./CategoricalChart-hgi4u2Cj.js";import"./CartesianAxis-BmjIZ0ze.js";import"./Layer-CTGc-K0x.js";import"./Text-Bj5BgFXV.js";import"./ZIndexLayer-CcrcQCA5.js";import"./Label-BmcTDRwN.js";import"./types-Dtqsw26i.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-7xRwLWjJ.js";import"./activeStyles-DhY_mseZ.js";import"./useAnimationId-MZK6ttd2.js";import"./Curve-DX4EHsBg.js";import"./step-CGNkKFow.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CmzedpGX.js";import"./Symbols-8NcEaW1n.js";import"./symbol-CaD_siND.js";import"./ActiveShapeUtils-8tt5vLaA.js";import"./ErrorBarContext-DbhMGC4y.js";import"./SetGraphicalItem-Jn4xtAjv.js";import"./useEffectiveDataKey-Cw5fZiBr.js";import"./useZoomAwareAnimation-C-5zgueW.js";import"./CSSTransitionAnimate-DtRdVrPt.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-DjkJSqwp.js";import"./uniqBy-CSMnZM2x.js";import"./iteratee-DE2nildX.js";import"./isArguments-D_mRQkS-.js";import"./Cross-D5BWuDBs.js";import"./Rectangle-B103WnDL.js";import"./Sector-DF2JgEQk.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
