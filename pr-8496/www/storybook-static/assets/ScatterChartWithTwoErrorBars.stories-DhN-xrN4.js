import{R as r}from"./iframe-CNrhsO2T.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-DEvV8CfA.js";import{S as p}from"./ScatterChart-CTJTvk5W.js";import{C as d}from"./CartesianGrid-CCvActvh.js";import{X as c}from"./XAxis-C7_mXuC0.js";import{Y as y}from"./YAxis-DP4ta60F.js";import{S as h}from"./Scatter-Desjm7U9.js";import{E as e}from"./ErrorBar-Bw7K2qrn.js";import{T as u}from"./Tooltip-5CK8s1Of.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-ClkWiEmB.js";import"./zIndexSlice-D9alHz-i.js";import"./resolveDefaultProps-DkRACRiV.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-jqwNFPNw.js";import"./index-Sp6KAnsm.js";import"./index-EG9LbxHx.js";import"./axisSelectors-DI4eA2Ot.js";import"./polarAxisSelectors-B12R_Uc-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CntMDjt9.js";import"./index-D0rytVzf.js";import"./index-CNzijC94.js";import"./renderedTicksSlice-DvRmAOkW.js";import"./index-Dbp3ZrDh.js";import"./fillDefinitions-_XIEt2CN.js";import"./CartesianChart-itH3bahS.js";import"./chartDataContext-C41Uu4Kb.js";import"./CategoricalChart-DdKjBIHk.js";import"./CartesianAxis-BvOVUgw2.js";import"./Layer-CsoxoaJs.js";import"./Text-DlGwU-br.js";import"./ZIndexLayer-BFXI4C0l.js";import"./Label-BSEreKQU.js";import"./types-DMhm0X2H.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-jm3RV3pE.js";import"./activeStyles-Bp-h9qPG.js";import"./useAnimationId-CcY7vPNp.js";import"./Curve-BPzHhOMf.js";import"./step-COyYUWLk.js";import"./path-BBMZd4YL.js";import"./tooltipContext-vizN6ikz.js";import"./Symbols-CohMCYZS.js";import"./symbol-Cd9_TCBB.js";import"./ActiveShapeUtils-CThu-h82.js";import"./ErrorBarContext-D-dxmawj.js";import"./SetGraphicalItem-BFHC0F5T.js";import"./useEffectiveDataKey-9xHBCpMc.js";import"./useZoomAwareAnimation-DE6jPKHF.js";import"./CSSTransitionAnimate-L-1TPiq4.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-BcUIpd47.js";import"./uniqBy-BLjtB2Mp.js";import"./iteratee-DTYttQM2.js";import"./isArguments-D_mRQkS-.js";import"./Cross-anKN4IMK.js";import"./Rectangle-DVv2kRDe.js";import"./Sector-BB0BE-4s.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
