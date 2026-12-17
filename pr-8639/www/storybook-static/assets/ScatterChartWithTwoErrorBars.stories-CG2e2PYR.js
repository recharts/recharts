import{R as r}from"./iframe-C0Dr-xeS.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-D0iymqPL.js";import{C as d}from"./CartesianGrid-CAgxW1zO.js";import{X as c}from"./XAxis-BWFTQxv5.js";import{Y as y}from"./YAxis-BEvAG5VJ.js";import{S as h}from"./Scatter-BtRJqwjX.js";import{E as e}from"./ErrorBar-rZmDCP3E.js";import{T as u}from"./Tooltip-Cb21aqm_.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DmjlGAzM.js";import"./zIndexSlice-DqNjtlfM.js";import"./resolveDefaultProps-DqIZ1f0u.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DFUwjESh.js";import"./index-fc1604rH.js";import"./index-DmeYf8Vd.js";import"./axisSelectors-C9X2ruZL.js";import"./polarAxisSelectors-B2WgURzR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cdg9XRwq.js";import"./index-ClTbbk4v.js";import"./renderedTicksSlice-BxbyLhP9.js";import"./index-DcRNypYp.js";import"./fillDefinitions-BoKwb7nw.js";import"./CartesianChart-NOLWZRKn.js";import"./chartDataContext-BFhV8DRB.js";import"./CategoricalChart-D3UfhiRv.js";import"./CartesianAxis-BCScKCVS.js";import"./tags-1ets24TJ.js";import"./Layer-O9VdCETf.js";import"./Text-k9nZ9x4C.js";import"./ZIndexLayer-CMSpEAnv.js";import"./Label-hhWKUbC4.js";import"./types-CTl1KLFE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-qpseXkWd.js";import"./activeStyles-CMqSMsBr.js";import"./useAnimationId-DLmGEsoY.js";import"./Curve-DkZC32a2.js";import"./step-CtiMTeuA.js";import"./path-BBMZd4YL.js";import"./tooltipContext-Ca_F8IaI.js";import"./Symbols-DFm6YPUU.js";import"./symbol-BJqMHcEm.js";import"./ActiveShapeUtils-9uhqBnvM.js";import"./ErrorBarContext-FIweFnGH.js";import"./SetGraphicalItem--_gHuo-t.js";import"./useEffectiveDataKey-KRLXfE67.js";import"./CSSTransitionAnimate-CbeS_GUD.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CKHtunS3.js";import"./Rectangle-DFGDoQwA.js";import"./Sector-BzWyNpLR.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
