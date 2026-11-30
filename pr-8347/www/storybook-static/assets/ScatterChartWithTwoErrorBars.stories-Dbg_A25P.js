import{R as r}from"./iframe-CFL1Fk_k.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-aPm_N5kG.js";import{C as d}from"./CartesianGrid-4ywzAY0a.js";import{X as c}from"./XAxis-C1xkCw7X.js";import{Y as y}from"./YAxis-Uz8-gB7r.js";import{S as h}from"./Scatter-CayC59iL.js";import{E as e}from"./ErrorBar-BcywdNoe.js";import{T as u}from"./Tooltip-NtICvKEA.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-hBUULpd3.js";import"./zIndexSlice-CKDljKzV.js";import"./resolveDefaultProps-pJMTNBpQ.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-D7zLpPx8.js";import"./index-umABQ3jW.js";import"./index-DYNevy27.js";import"./axisSelectors-EXuw7N60.js";import"./polarAxisSelectors-D8wCBJqu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-G5N0c8Eh.js";import"./index-DsV4D07u.js";import"./index-D5ZgDqdF.js";import"./renderedTicksSlice-DRmGFd_F.js";import"./index-CkQf8W9S.js";import"./fillDefinitions-CTBzd_r0.js";import"./CartesianChart-BuNe7cZ9.js";import"./chartDataContext-DgwAglyD.js";import"./CategoricalChart-Dbzz1PT7.js";import"./CartesianAxis-Brq-Yqlg.js";import"./Layer-B8X62ydZ.js";import"./Text-tFf-f9ZE.js";import"./ZIndexLayer-BGFxr7P5.js";import"./Label-BrSQqCox.js";import"./types-Dm5MiaO6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-Dx0Jw4_O.js";import"./activeStyles-BFjvthGj.js";import"./useAnimationId-C0oYzXNE.js";import"./Curve-Dzvz9fcR.js";import"./step-bdsSRhdc.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DYA7aefp.js";import"./Symbols-D-dFz4bt.js";import"./symbol-Dl68kvaC.js";import"./ActiveShapeUtils-FNrt3Wim.js";import"./ErrorBarContext-D28u5R7_.js";import"./SetGraphicalItem-DeWBjRiH.js";import"./useEffectiveDataKey-CGEhBy_z.js";import"./CSSTransitionAnimate-DeUwVYPB.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Dw8EAe8f.js";import"./uniqBy-CiL90nVr.js";import"./iteratee-g6FGlWKN.js";import"./isArguments-yB-y1yaH.js";import"./Cross-CzSz9p-e.js";import"./Rectangle-Cjl3szvk.js";import"./Sector-B9Id6pgr.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Ar as __namedExportsOrder,Yr as default};
