import{R as r}from"./iframe-LJm_XL5x.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-CbhCsSyw.js";import{C as d}from"./CartesianGrid-CAJ6gmcv.js";import{X as c}from"./XAxis-D_RxHks4.js";import{Y as y}from"./YAxis-DZPmYaaK.js";import{S as h}from"./Scatter-CUodzx_c.js";import{E as e}from"./ErrorBar-CnpA2EMj.js";import{T as u}from"./Tooltip-Ct-D-ABt.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-NRLibnW_.js";import"./zIndexSlice-6rLKyanl.js";import"./resolveDefaultProps-Ca4pVK7J.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CkMArQBO.js";import"./index-Dye4ps4i.js";import"./index-78ZqCwxm.js";import"./axisSelectors-BS-XHQ3q.js";import"./polarAxisSelectors-RiOZSGh0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-6M-Wf7MQ.js";import"./index-C7gxXl5e.js";import"./renderedTicksSlice-CQ346f-M.js";import"./index-DPl4MXck.js";import"./fillDefinitions-B3dkZxs5.js";import"./CartesianChart-BzTHTi0N.js";import"./chartDataContext-Bdn8FCFQ.js";import"./CategoricalChart-BQ_tS3Bp.js";import"./CartesianAxis-9nOCHKVh.js";import"./tags-1ets24TJ.js";import"./Layer-CDI8KSGp.js";import"./Text-CjgnWT2l.js";import"./ZIndexLayer-B7D9Ohhg.js";import"./Label-RWzVirRW.js";import"./types-D7w6TygR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-sLMHSwFd.js";import"./activeStyles-BPUmxxEl.js";import"./useAnimationId-CogZaPwI.js";import"./Curve-CZ7gvxYc.js";import"./step-DzcC7qAj.js";import"./path-BBMZd4YL.js";import"./tooltipContext-BZ6W3xc0.js";import"./Symbols-CKf5cCf5.js";import"./symbol-CCupY1QW.js";import"./ActiveShapeUtils-CvjVjMX5.js";import"./ErrorBarContext-Bg-KNBEr.js";import"./SetGraphicalItem-ChCFU5uJ.js";import"./useEffectiveDataKey-rPNB9WhR.js";import"./CSSTransitionAnimate-CPqFvsPC.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-JcOZGm_r.js";import"./Rectangle-c06MnXFA.js";import"./Sector-BkntExYD.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Xr as __namedExportsOrder,Er as default};
