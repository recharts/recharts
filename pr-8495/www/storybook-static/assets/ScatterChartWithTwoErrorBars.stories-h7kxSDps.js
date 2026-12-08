import{R as r}from"./iframe-BXl_81OY.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-DEvV8CfA.js";import{S as p}from"./ScatterChart-CUdxVmLM.js";import{C as d}from"./CartesianGrid-BIkVSTRR.js";import{X as c}from"./XAxis-D002BYdE.js";import{Y as y}from"./YAxis-qJ_cwqdh.js";import{S as h}from"./Scatter-BgP_wD5r.js";import{E as e}from"./ErrorBar-DSpiRtzy.js";import{T as u}from"./Tooltip-BgZlI-v_.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BhSb2_6r.js";import"./zIndexSlice-Ce6ZxjCv.js";import"./resolveDefaultProps-B72ogqoE.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Bq4_LG-o.js";import"./index-j2LVoBD-.js";import"./index-lX-TpieS.js";import"./axisSelectors-0kKFzIda.js";import"./polarAxisSelectors-DZNyqU6p.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B2dCNPt6.js";import"./index-CQsr-j4F.js";import"./index-CxFVHvzb.js";import"./renderedTicksSlice-k_cSE0Zx.js";import"./index-Bxvi2pkw.js";import"./fillDefinitions-BChsH9dj.js";import"./CartesianChart-CgaqYGi2.js";import"./chartDataContext-BZPnLicn.js";import"./CategoricalChart-cEFlTf56.js";import"./CartesianAxis-BjEiDHSO.js";import"./Layer-DDVCUvU7.js";import"./Text-C-_IW7r9.js";import"./ZIndexLayer-Dqgp35Oc.js";import"./Label-Cxl8YhV9.js";import"./types-Bu8gRljY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-B7bP0NMT.js";import"./activeStyles-CjNfNMRt.js";import"./useAnimationId-BDdxgv_1.js";import"./Curve-FYdRVvx6.js";import"./step-BMGV6p97.js";import"./path-BBMZd4YL.js";import"./tooltipContext-Lt4vEx3n.js";import"./Symbols-CmJa7GDo.js";import"./symbol-MZRFSfNf.js";import"./ActiveShapeUtils-B402cA10.js";import"./ErrorBarContext-CiMHOrUv.js";import"./SetGraphicalItem-C5UVEAZG.js";import"./useEffectiveDataKey-Dl719bV2.js";import"./useZoomAwareAnimation-BRIfRnzt.js";import"./CSSTransitionAnimate-yj74fgC9.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-DIIsuy7y.js";import"./uniqBy-DU6n0RSH.js";import"./iteratee-zFKISd6k.js";import"./isArguments-zymKnsAs.js";import"./Cross-Btm9zIoX.js";import"./Rectangle-KU8Bj0LC.js";import"./Sector-DQgAgfjS.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
