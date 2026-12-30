import{R as r}from"./iframe-Cw3eybZn.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-CdoOMv_Y.js";import{C as d}from"./CartesianGrid-oKSaCM0U.js";import{X as c}from"./XAxis-BM9mfYuA.js";import{Y as y}from"./YAxis-Bj91qzSQ.js";import{S as h}from"./Scatter-DcxVLJBU.js";import{E as e}from"./ErrorBar-24Kop7Vb.js";import{T as u}from"./Tooltip-Dty_7-1H.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-k9Ug3D7N.js";import"./zIndexSlice-BqufBBMC.js";import"./resolveDefaultProps-eD9d_170.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-x5Uhypwh.js";import"./index-CcCCrg1D.js";import"./index-CaPxOSck.js";import"./axisSelectors-CvTRqI8b.js";import"./viewport-C883Fu3Q.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BDSK_wQe.js";import"./index-Dq9WxAOQ.js";import"./renderedTicksSlice-BD5zssVB.js";import"./index-CWK_WZLH.js";import"./fillDefinitions-DPc3l0F2.js";import"./CartesianChart-Dsxb_vDz.js";import"./chartDataContext-CO4wxn87.js";import"./CategoricalChart-CNIdgEch.js";import"./getTicks-CTflX2oY.js";import"./Text-FYLtAcn7.js";import"./ZIndexLayer-DfdbYqAs.js";import"./CartesianAxis-CrMEmYHy.js";import"./tags-1ets24TJ.js";import"./Layer-Dw04Jrgs.js";import"./Label-Gi8qd8Vk.js";import"./types-9uaMAelZ.js";import"./zoomAnimationRegistry-PlOo1snV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-Bv2j5Q8v.js";import"./tooltipContext-CqZHzPly.js";import"./Curve-BIIQxB4Y.js";import"./step-DzjUA3xx.js";import"./path-BBMZd4YL.js";import"./Symbols-B0oPPxr9.js";import"./symbol-CLJ2Wd0A.js";import"./ActiveShapeUtils-B38x4-An.js";import"./ErrorBarContext-Bj9eFZXy.js";import"./activeRowSelectors-GYupsihl.js";import"./activeStyles-CoWeZqrH.js";import"./useAnimationId-DVwRepP6.js";import"./SetGraphicalItem-B1zXnIAx.js";import"./useEffectiveDataKey-CbwlG9FR.js";import"./CSSTransitionAnimate-BXOqLKaD.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BEVP1Yic.js";import"./Rectangle-D-9czPkM.js";import"./Sector-nHmPVtV1.js";const Sr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Dr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Dr as __namedExportsOrder,Sr as default};
