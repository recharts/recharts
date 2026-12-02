import{R as r}from"./iframe-Ci7fIxTq.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-Swog3-tO.js";import{S as p}from"./ScatterChart-BTk7pIkh.js";import{C as d}from"./CartesianGrid-Bi3kp4rX.js";import{X as c}from"./XAxis-DJt_Ekm-.js";import{Y as y}from"./YAxis-WBxINV4G.js";import{S as h}from"./Scatter-BtM0jfqc.js";import{E as e}from"./ErrorBar-BT50HEAb.js";import{T as u}from"./Tooltip-CPy2UAWO.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C_8syDAU.js";import"./zIndexSlice-CYNvekQq.js";import"./resolveDefaultProps-Dtnaj5Ih.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CBe3F4L0.js";import"./index-Do0BB5dj.js";import"./index-CLPTl5Fh.js";import"./axisSelectors-DJW2bLVP.js";import"./polarAxisSelectors-B_K-RsL-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DoU6mfz_.js";import"./index-DRSwwpe0.js";import"./index-BW12FFlL.js";import"./renderedTicksSlice-B59zXgNl.js";import"./index-BecRH1aD.js";import"./fillDefinitions-D_wQjOqF.js";import"./CartesianChart-tzYybs0q.js";import"./chartDataContext-0GYN-Vld.js";import"./CategoricalChart-D-LeNM4t.js";import"./CartesianAxis-De5ZquE4.js";import"./Layer-bJvDZT-a.js";import"./Text-C2OEIonf.js";import"./ZIndexLayer-DzQeQLJT.js";import"./Label-hftUR_om.js";import"./types-CA6XBQnJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-D9YwH6sM.js";import"./activeStyles-Bt3nODt3.js";import"./useAnimationId-6uIGqk-u.js";import"./Curve-C7wIREAW.js";import"./step-bcryI1f-.js";import"./path-BBMZd4YL.js";import"./tooltipContext-xBgU9zUk.js";import"./Symbols-83CmWoMh.js";import"./symbol-C-AS8PIG.js";import"./ActiveShapeUtils-D6jtIfaa.js";import"./ErrorBarContext-CTad6QQl.js";import"./SetGraphicalItem-BrDFDDMX.js";import"./useEffectiveDataKey-Cz-ai00Z.js";import"./useZoomAwareAnimation-DP6gRdA9.js";import"./CSSTransitionAnimate-Nye9lnIR.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-CaGpyYu8.js";import"./uniqBy-CQb218Mc.js";import"./iteratee-CNReGfXF.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BAvLZ_tn.js";import"./Rectangle-hNnwJuNf.js";import"./Sector-DUuaA45X.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
