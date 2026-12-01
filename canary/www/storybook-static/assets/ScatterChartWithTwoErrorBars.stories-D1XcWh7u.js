import{R as r}from"./iframe-CVP-6tjf.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-CfGdjpWa.js";import{C as d}from"./CartesianGrid-Dzw1Xa2e.js";import{X as c}from"./XAxis-BNE_O94A.js";import{Y as y}from"./YAxis-w_Z4vCl8.js";import{S as h}from"./Scatter-9EUaO3VF.js";import{E as e}from"./ErrorBar-2e9Ik9hJ.js";import{T as u}from"./Tooltip-BmmmfTof.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-7d20l7gF.js";import"./zIndexSlice-C-FtamHp.js";import"./resolveDefaultProps-9H8fo_Vr.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CSznr2Ua.js";import"./index-DmtiJJeX.js";import"./index-Bk2-HCqo.js";import"./axisSelectors-DkZeqBTp.js";import"./polarAxisSelectors-Db-tsPAa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BCBcUY_9.js";import"./index-CuAou5di.js";import"./index-DZQiVcoK.js";import"./renderedTicksSlice-BPtrZhZ0.js";import"./index-WbrQeOGs.js";import"./fillDefinitions-BTkoRvsO.js";import"./CartesianChart-dRmvHJt2.js";import"./chartDataContext-CH-0DVgG.js";import"./CategoricalChart-xNRKppkz.js";import"./CartesianAxis-CAXeKkOm.js";import"./Layer-Bfe63ujy.js";import"./Text-CqwDzQI1.js";import"./ZIndexLayer-BDRsBXxF.js";import"./Label-Cl_sKhZn.js";import"./types-CH2cDhZe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-D1P6y-JJ.js";import"./activeStyles-GtDn1h_z.js";import"./useAnimationId-D5Z6cxAZ.js";import"./Curve-Dj0WQ3UG.js";import"./step-iah7Gjjl.js";import"./path-BBMZd4YL.js";import"./tooltipContext-2iqFCq7r.js";import"./Symbols-CZcvKRI2.js";import"./symbol-DUsJsR-F.js";import"./ActiveShapeUtils-DdfwM2Sz.js";import"./ErrorBarContext-gnADMTqr.js";import"./SetGraphicalItem-CZc-2uZH.js";import"./useEffectiveDataKey-CJwqBpWL.js";import"./useZoomAwareAnimation-Dwsc4pPC.js";import"./CSSTransitionAnimate-BklFbwBT.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-BWqno8HV.js";import"./uniqBy-CeoXMDsO.js";import"./iteratee-DAQc0dwB.js";import"./isArguments-D_mRQkS-.js";import"./Cross-CbqsgE6l.js";import"./Rectangle-C1TBKI55.js";import"./Sector-BjuFKWtp.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
