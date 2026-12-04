import{R as r}from"./iframe-NKnUPUei.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-ES4qJMzI.js";import{S as p}from"./ScatterChart-DwbQk7gE.js";import{C as d}from"./CartesianGrid-BY5wqxe0.js";import{X as c}from"./XAxis-DFFXpHoI.js";import{Y as y}from"./YAxis-CRt90hVp.js";import{S as h}from"./Scatter-BSiZesCW.js";import{E as e}from"./ErrorBar-BJzWvLRs.js";import{T as u}from"./Tooltip-CostEkLY.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-WeGSjJiF.js";import"./zIndexSlice-CFgbRenr.js";import"./resolveDefaultProps-yG2RjKoG.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D0ITJJb9.js";import"./index-Not4Abyi.js";import"./index-CEwmploh.js";import"./axisSelectors-LxwumFks.js";import"./polarAxisSelectors-CRge828i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DaR7Rb5F.js";import"./index-D_xqp8B4.js";import"./index-SY6KJH1m.js";import"./renderedTicksSlice-E-dgeeDz.js";import"./index-DTp8Topf.js";import"./fillDefinitions-oBmelg2O.js";import"./CartesianChart-NOMh5sqo.js";import"./chartDataContext-BwuLtir5.js";import"./CategoricalChart-BMG1Gq4M.js";import"./CartesianAxis-CqFAjo5M.js";import"./Layer-ByHTmY5Q.js";import"./Text-D_40tThc.js";import"./ZIndexLayer-Dx5WCXAd.js";import"./Label-BGsqUgGl.js";import"./types-DAW8AK5r.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-B8NdqU6F.js";import"./activeStyles-CHRfBdNS.js";import"./useAnimationId-DKBDZfNH.js";import"./Curve-Sh99PMRJ.js";import"./step-BDo-kAv5.js";import"./path-BBMZd4YL.js";import"./tooltipContext-BYdC9UfW.js";import"./Symbols-q9bCfGpr.js";import"./symbol-CzU7xSv4.js";import"./ActiveShapeUtils-DUSqC2Kv.js";import"./ErrorBarContext-D4_J8GdK.js";import"./SetGraphicalItem-hmfhjggS.js";import"./useEffectiveDataKey-C_nRlWvt.js";import"./useZoomAwareAnimation-Gw5ZNRN4.js";import"./CSSTransitionAnimate-Cn9AvTID.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-iSfAuSky.js";import"./uniqBy-B5Qnk7G3.js";import"./iteratee-nVI-GBhP.js";import"./isArguments-D_mRQkS-.js";import"./Cross-TUJeVkyo.js";import"./Rectangle-Cg6Htle1.js";import"./Sector-B84X1LZ4.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
