import{R as r}from"./iframe-DrO2pF4n.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-DEvV8CfA.js";import{S as p}from"./ScatterChart-DLBvl6RP.js";import{C as d}from"./CartesianGrid-QPq07a1d.js";import{X as c}from"./XAxis-DeX8BCu1.js";import{Y as y}from"./YAxis-CIVxQFA6.js";import{S as h}from"./Scatter-DVLcWFUN.js";import{E as e}from"./ErrorBar-CdR981zo.js";import{T as u}from"./Tooltip-DRWMp9A9.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DGHoGGQg.js";import"./zIndexSlice-CYlY3U4L.js";import"./resolveDefaultProps-Dnt9swib.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-bSAI8GOK.js";import"./index-CieacA8s.js";import"./index-CKUo5ZQv.js";import"./axisSelectors-Bbh3fchb.js";import"./polarAxisSelectors-CuTcp4t5.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-8NXWakTb.js";import"./index-CVL2zrFQ.js";import"./index-CJfHb6C_.js";import"./renderedTicksSlice-Bd459vbc.js";import"./index-BPdUxO02.js";import"./fillDefinitions-BbeyD_ZQ.js";import"./CartesianChart-BDhhO7EM.js";import"./chartDataContext-C1bsNEPw.js";import"./CategoricalChart-UDg0BP9m.js";import"./CartesianAxis-DIz3z3bB.js";import"./Layer-B1l1D3gS.js";import"./Text-D2lIgNe9.js";import"./ZIndexLayer-f-upwzmC.js";import"./Label-CKWQY3K7.js";import"./types-CKGS4QeT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-Ct4k0MJ_.js";import"./activeStyles-Vax7Shxi.js";import"./useAnimationId-CKle67R0.js";import"./Curve-B9ZWYha6.js";import"./step-Djkv9LuB.js";import"./path-BBMZd4YL.js";import"./tooltipContext-BAyeOn1S.js";import"./Symbols-we_U8oIJ.js";import"./symbol-CvndgDHH.js";import"./ActiveShapeUtils-iQrZ7r5S.js";import"./ErrorBarContext-D-N-mq5j.js";import"./SetGraphicalItem-XZgGPbik.js";import"./useEffectiveDataKey-6LaKyej8.js";import"./useZoomAwareAnimation-Do3dRZbR.js";import"./CSSTransitionAnimate-CAuXxYQ3.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Clufx5-g.js";import"./uniqBy-CRsbAN9e.js";import"./iteratee-_gxRtCeK.js";import"./isArguments-D_mRQkS-.js";import"./Cross-ofbcOG1C.js";import"./Rectangle-BOgEnWjL.js";import"./Sector-CKau_gg-.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
