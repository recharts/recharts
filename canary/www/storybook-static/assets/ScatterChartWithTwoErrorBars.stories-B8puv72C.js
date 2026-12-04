import{R as r}from"./iframe-BBzanN8k.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-ES4qJMzI.js";import{S as p}from"./ScatterChart-C3g17U_h.js";import{C as d}from"./CartesianGrid-DBwGGOCp.js";import{X as c}from"./XAxis-BUQpBu7N.js";import{Y as y}from"./YAxis-BF4rxbeD.js";import{S as h}from"./Scatter-XVMsGta8.js";import{E as e}from"./ErrorBar-B18UUA_E.js";import{T as u}from"./Tooltip-Bf8ToQmF.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C_udMZoZ.js";import"./zIndexSlice-cFjwfXIR.js";import"./resolveDefaultProps-BjTO9z8x.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-32Oiji43.js";import"./index-D3Y0r9RO.js";import"./index-DFtuFGXl.js";import"./axisSelectors-B_MOE-tS.js";import"./polarAxisSelectors-CX9QeYXV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6T6vF5m.js";import"./index-BUuYb-bH.js";import"./index-B2v3fAFL.js";import"./renderedTicksSlice-dGF6_ia-.js";import"./index-Dn-6NWpA.js";import"./fillDefinitions-ClhUyiku.js";import"./CartesianChart-nYlki0S5.js";import"./chartDataContext-DjwOGjcx.js";import"./CategoricalChart-D8OmtX5O.js";import"./CartesianAxis-B6BN_L1j.js";import"./Layer-B7gO5TWi.js";import"./Text-CbbPb3X-.js";import"./ZIndexLayer-BUkjx6-Q.js";import"./Label-CH3_4WLq.js";import"./types-B0qAzGw7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-BoFniryL.js";import"./activeStyles-DaO2yu8P.js";import"./useAnimationId-6CLyznB1.js";import"./Curve-CI4ygxm8.js";import"./step-gjW95bTc.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DF4ThUUg.js";import"./Symbols-tyS_Dk10.js";import"./symbol-Ht3c4w6y.js";import"./ActiveShapeUtils-CHUY6bj3.js";import"./ErrorBarContext-CzPaz9KF.js";import"./SetGraphicalItem-DQ-mLK82.js";import"./useEffectiveDataKey-CjT_xaN8.js";import"./useZoomAwareAnimation-2xUBhTuH.js";import"./CSSTransitionAnimate-Nq1FSLI0.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-XZ_SnrMA.js";import"./uniqBy-uLjImQA0.js";import"./iteratee-CFuCwZgc.js";import"./isArguments-D_mRQkS-.js";import"./Cross-FjDozTVY.js";import"./Rectangle-B-_PcjlQ.js";import"./Sector-CnWAnUgb.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
