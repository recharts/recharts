import{R as r}from"./iframe-CzBEbYhj.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-DEvV8CfA.js";import{S as p}from"./ScatterChart-CS6j0cF0.js";import{C as d}from"./CartesianGrid-CE-JnJgE.js";import{X as c}from"./XAxis-BqnOV5Rw.js";import{Y as y}from"./YAxis-eJmbrg06.js";import{S as h}from"./Scatter-DngaWwh9.js";import{E as e}from"./ErrorBar-DqjjPWtu.js";import{T as u}from"./Tooltip-D0nTLZP7.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DBbqsWe5.js";import"./zIndexSlice-Bf3bXajj.js";import"./resolveDefaultProps-Bo0t7wWm.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-PZpQY1KK.js";import"./index-D4Tw54oW.js";import"./index-TuTZFmRt.js";import"./axisSelectors-CdiUpbI0.js";import"./polarAxisSelectors-CB_oOTX-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DakjNN4B.js";import"./index-By-L_dUL.js";import"./index-0IIa88Vj.js";import"./renderedTicksSlice-BDGSNRca.js";import"./index-BMa8RP32.js";import"./fillDefinitions-Bz05taga.js";import"./CartesianChart-fNBdGPzw.js";import"./chartDataContext-DH-BeFvI.js";import"./CategoricalChart-DL195hTi.js";import"./CartesianAxis-CQuPKPO-.js";import"./Layer-bIqPQFBm.js";import"./Text-D-4YgFhn.js";import"./ZIndexLayer-yvl452b0.js";import"./Label-Be2vFfQW.js";import"./types-Bs3UE4sH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-BP3G2PHI.js";import"./activeStyles-BzjAMXix.js";import"./useAnimationId-BoCQ-5uY.js";import"./Curve-CCN6jEkF.js";import"./step-CoWKRSyU.js";import"./path-BBMZd4YL.js";import"./tooltipContext-BfKMfysO.js";import"./Symbols-dof-vXoy.js";import"./symbol-Dr9m12Jp.js";import"./ActiveShapeUtils-BweuAsCT.js";import"./ErrorBarContext-CiD5pDFZ.js";import"./SetGraphicalItem-CSEy3c6g.js";import"./useEffectiveDataKey-C0ddQlJl.js";import"./useZoomAwareAnimation-DMEsvxre.js";import"./CSSTransitionAnimate-qZ94Zuwe.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Ba3y0BIV.js";import"./uniqBy-D3c0qU_E.js";import"./iteratee-9wGqPuo8.js";import"./isArguments-B4od1vDN.js";import"./Cross-L4wOt-NW.js";import"./Rectangle-B-NXUltK.js";import"./Sector-B4NhtB06.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
