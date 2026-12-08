import{R as r}from"./iframe-BcqZsjTO.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-CshXjc5F.js";import{S as p}from"./ScatterChart-D3JrJwOk.js";import{C as d}from"./CartesianGrid-ByvbVFPH.js";import{X as c}from"./XAxis-CfGiz9fC.js";import{Y as y}from"./YAxis-Dfaz2yO2.js";import{S as h}from"./Scatter-D9_qwpDs.js";import{E as e}from"./ErrorBar-BsHnztN_.js";import{T as u}from"./Tooltip-3tJW7HuV.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CkNHsYL7.js";import"./zIndexSlice-cfroTAuE.js";import"./resolveDefaultProps-B-IXJGFr.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B7ZfOxFW.js";import"./index-CFKVC7gg.js";import"./index-BI5DIn_8.js";import"./axisSelectors-C-lTngRB.js";import"./polarAxisSelectors-CE7B_XEZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C5qpdJFK.js";import"./index-B8x3kL28.js";import"./index-CH8RyzoC.js";import"./renderedTicksSlice-DL_K6Uft.js";import"./index-JFXGPfFk.js";import"./fillDefinitions-suK_LkZt.js";import"./CartesianChart-5hrkxVEv.js";import"./chartDataContext-D2dV_-Oi.js";import"./CategoricalChart-D37XK35U.js";import"./CartesianAxis-Dx_CoslD.js";import"./Layer-BKsGy2av.js";import"./Text-BbhTjt4c.js";import"./ZIndexLayer-r_BkmvU_.js";import"./Label-DbcpUAKv.js";import"./types-CfXFSA-T.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-DOOr7Nl7.js";import"./activeStyles-C5sRR6Wp.js";import"./useAnimationId-5bcN8E98.js";import"./Curve-C8N7DgOM.js";import"./step-BRXIPJjj.js";import"./path-BBMZd4YL.js";import"./tooltipContext-D23czj1R.js";import"./Symbols--l7g9Olq.js";import"./symbol-DLh4Xxdl.js";import"./ActiveShapeUtils-DCWezKZ0.js";import"./ErrorBarContext-ru-3GiyE.js";import"./SetGraphicalItem-DjSitlxm.js";import"./useEffectiveDataKey-C_0nSbll.js";import"./useZoomAwareAnimation-BW0rilc7.js";import"./CSSTransitionAnimate-Co4S1Ptv.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-CbyIqNkj.js";import"./uniqBy-DAZ38UFB.js";import"./iteratee-BsIhTxVb.js";import"./isArguments-CdIeqfol.js";import"./Cross-DWFXkiVy.js";import"./Rectangle-AxBKUkVJ.js";import"./Sector-BlUnHhCk.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
