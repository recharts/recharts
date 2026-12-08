import{R as r}from"./iframe-CdZ8CV-1.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-DEvV8CfA.js";import{S as p}from"./ScatterChart-DrecnDO8.js";import{C as d}from"./CartesianGrid-BI-ctQKi.js";import{X as c}from"./XAxis-CMAQFSQP.js";import{Y as y}from"./YAxis-DELNaYCY.js";import{S as h}from"./Scatter-Cw3Y5qcS.js";import{E as e}from"./ErrorBar-C24Kz6cB.js";import{T as u}from"./Tooltip-1UlDhE8o.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-aIYCwNIW.js";import"./zIndexSlice-CmU-HCBm.js";import"./resolveDefaultProps-Ckv2l1Q3.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BY-Tpmmx.js";import"./index-FJYY8UYc.js";import"./index-bcAh3pS8.js";import"./axisSelectors-DTOzoqSU.js";import"./polarAxisSelectors-DgO8ktTG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DvoF5pG8.js";import"./index-DdwGlbUX.js";import"./index-Cu9M65AJ.js";import"./renderedTicksSlice-C6SUCZcL.js";import"./index-lHU2o6tX.js";import"./fillDefinitions-OJOasU9E.js";import"./CartesianChart-Bp2-8j-C.js";import"./chartDataContext-Yk6e8o3j.js";import"./CategoricalChart-DMwZcj__.js";import"./CartesianAxis-BseI0RSa.js";import"./Layer-DQqaVzQd.js";import"./Text-5l9rETpk.js";import"./ZIndexLayer-D7zg8SQR.js";import"./Label-DmODux2E.js";import"./types-DF7mwfYe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-B0PEN8yC.js";import"./activeStyles-izdLFOTW.js";import"./useAnimationId-DcLOdUvl.js";import"./Curve-BO7MhYVv.js";import"./step-DvUvfffo.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CcEjYta4.js";import"./Symbols-CkXvxekU.js";import"./symbol-Bts4F2in.js";import"./ActiveShapeUtils-8hNIQrT8.js";import"./ErrorBarContext-Bw0V28-i.js";import"./SetGraphicalItem-B2fCsXus.js";import"./useEffectiveDataKey-C5e5Tmid.js";import"./useZoomAwareAnimation-CyDcwoc3.js";import"./CSSTransitionAnimate-CtpwgHEP.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-B5BiFT12.js";import"./uniqBy-x0sbMDWy.js";import"./iteratee-SSAnV2oG.js";import"./isArguments-D1a28D0b.js";import"./Cross-JwF7OZvd.js";import"./Rectangle-DyOUmFUa.js";import"./Sector-DnO7v2ME.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
