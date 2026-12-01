import{R as r}from"./iframe-Up88LqYZ.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-BK-E-TLm.js";import{C as d}from"./CartesianGrid-BPpSoIBh.js";import{X as c}from"./XAxis-v0ZrILeK.js";import{Y as y}from"./YAxis-hiVOYM70.js";import{S as h}from"./Scatter-DWfArktp.js";import{E as e}from"./ErrorBar-WQYZruZb.js";import{T as u}from"./Tooltip-B5PBi9n6.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-YZWAHoL3.js";import"./zIndexSlice-Bqzv1Vrs.js";import"./resolveDefaultProps-4Yil-QUk.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DEhFLHS4.js";import"./index-BGe_RtLx.js";import"./index-DjfPzfVK.js";import"./axisSelectors-CZobvgA8.js";import"./polarAxisSelectors-DrqEztzP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Cq1Dx5il.js";import"./index-BxPzB5G4.js";import"./index-Dx-DA6zb.js";import"./renderedTicksSlice-DFC_ZSD_.js";import"./index-BPFhjkAq.js";import"./fillDefinitions-8TQ_7ohY.js";import"./CartesianChart-DeouivKB.js";import"./chartDataContext-0Fyhbx96.js";import"./CategoricalChart-BWtUqWMw.js";import"./CartesianAxis-C7RKxyTT.js";import"./Layer-BM2PQyEP.js";import"./Text-DvWsY1wO.js";import"./ZIndexLayer-BAhFtwe0.js";import"./Label-DXSXJGA_.js";import"./types-DmRbSPeI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-BJbRcmSj.js";import"./activeStyles-BELCiaeB.js";import"./useAnimationId-CfdE7oEX.js";import"./Curve-CY7Id-qZ.js";import"./step-pJ2KIKCV.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CiUFe-V9.js";import"./Symbols-tGXfs6Y4.js";import"./symbol-WWZTB1LB.js";import"./ActiveShapeUtils-CCxWQbVQ.js";import"./ErrorBarContext-B6QbeAXx.js";import"./SetGraphicalItem-BpjMToiT.js";import"./useEffectiveDataKey-ffA8vEmV.js";import"./useZoomAwareAnimation-BmUh89J2.js";import"./CSSTransitionAnimate-3fpW7avm.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-C8kMVV9U.js";import"./uniqBy-ClVJHctL.js";import"./iteratee-BpSnbZuL.js";import"./isArguments-D_mRQkS-.js";import"./Cross-rEORcR2O.js";import"./Rectangle-D3sBIvEc.js";import"./Sector-B1_ZID9E.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
