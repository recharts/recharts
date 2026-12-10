import{R as r}from"./iframe-ClcNgFTC.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-DJzsk0jH.js";import{C as d}from"./CartesianGrid-B8BRAXI9.js";import{X as c}from"./XAxis-BdgpSgOJ.js";import{Y as y}from"./YAxis-Cb9SiR9o.js";import{S as h}from"./Scatter-BiWdgtu2.js";import{E as e}from"./ErrorBar-BffWJdNU.js";import{T as u}from"./Tooltip-Ch7xnAJt.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bl6Lkyte.js";import"./zIndexSlice-D233-VNj.js";import"./resolveDefaultProps-CKCRfi8N.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-qbKRCG9A.js";import"./index-DvFSo5ex.js";import"./index-BzE-vFwU.js";import"./axisSelectors-zxMaK5W6.js";import"./polarAxisSelectors-BZaznLRW.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CBHX-s7o.js";import"./index-CdbA7dA8.js";import"./renderedTicksSlice-CXmbDB1A.js";import"./index-Dg-K2FGP.js";import"./fillDefinitions-BEWpEGBq.js";import"./CartesianChart-N_KtqU3o.js";import"./chartDataContext-B2QIWOHQ.js";import"./CategoricalChart-C2Cb2kLj.js";import"./CartesianAxis-COF5z_t7.js";import"./tags-1ets24TJ.js";import"./Layer-CatI_X8K.js";import"./Text-CDlRKyU_.js";import"./ZIndexLayer-BlhjkUD_.js";import"./Label-CXVJS4Fl.js";import"./types-BVUn1IMf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-BVXJ88qW.js";import"./activeStyles-BxjK7hs-.js";import"./useAnimationId-CFCIrllZ.js";import"./Curve-D_ZZSaf4.js";import"./step-BuDUCLZt.js";import"./path-BBMZd4YL.js";import"./tooltipContext-BfnF-n-N.js";import"./Symbols-CACwGWvj.js";import"./symbol-CpI2OFMx.js";import"./ActiveShapeUtils-JkULlDZa.js";import"./ErrorBarContext-DcAeh2Hu.js";import"./SetGraphicalItem-ClT7COTO.js";import"./useEffectiveDataKey-BnQ73eu9.js";import"./CSSTransitionAnimate-BJzLWF27.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-aIF26d2n.js";import"./Rectangle-C8R1K0Aw.js";import"./Sector-CQMtd5X8.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
