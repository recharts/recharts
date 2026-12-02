import{R as r}from"./iframe-DnN01vHc.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-Swog3-tO.js";import{S as p}from"./ScatterChart-CyVNeyee.js";import{C as d}from"./CartesianGrid-BZbgldfW.js";import{X as c}from"./XAxis-CcvuoObq.js";import{Y as y}from"./YAxis-zYcGWT-X.js";import{S as h}from"./Scatter-CIubTz7g.js";import{E as e}from"./ErrorBar-CIgnO1Mi.js";import{T as u}from"./Tooltip-BBWbwmdm.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BbuTxQX8.js";import"./zIndexSlice-D3gpD6xF.js";import"./resolveDefaultProps-2-1xizbL.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CBFVjLl1.js";import"./index-CRLHPUw_.js";import"./index-WyVMRx0Y.js";import"./axisSelectors-DpQnCAUq.js";import"./polarAxisSelectors-zoqiljhg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ybp5vOgC.js";import"./index-Bnm2rnhY.js";import"./index-xOGwNEHP.js";import"./renderedTicksSlice-BvHNMF1d.js";import"./index-DLIDaOxd.js";import"./fillDefinitions-C0LRStqN.js";import"./CartesianChart-CHcM0AC2.js";import"./chartDataContext-D4VkcqMK.js";import"./CategoricalChart-CQNXG4-L.js";import"./CartesianAxis-kYj2IwRr.js";import"./Layer-fXjnh_Ub.js";import"./Text-BPiyzv8j.js";import"./ZIndexLayer-Ds3u7zzC.js";import"./Label-COanspfY.js";import"./types-Bvjo7pxI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-BhtlkZv_.js";import"./activeStyles-BXhwpEv0.js";import"./useAnimationId-C-g0fPcj.js";import"./Curve-BmHcgOdA.js";import"./step-DJu0bsI1.js";import"./path-BBMZd4YL.js";import"./tooltipContext-qc4TfArn.js";import"./Symbols-DmX81-Ik.js";import"./symbol-Nws3EsZ-.js";import"./ActiveShapeUtils-D91j7FjT.js";import"./ErrorBarContext-F5L9pXiP.js";import"./SetGraphicalItem-CMH2Wye7.js";import"./useEffectiveDataKey-CksSMp8A.js";import"./useZoomAwareAnimation-DqDXUaqz.js";import"./CSSTransitionAnimate-CfXmEzF8.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-D7E7GSLd.js";import"./uniqBy-sczlkksm.js";import"./iteratee-C-FaSwGt.js";import"./isArguments-D_mRQkS-.js";import"./Cross-Boew67QC.js";import"./Rectangle-DZFKJuZO.js";import"./Sector-dOMZZZU4.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
