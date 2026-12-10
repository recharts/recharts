import{R as r}from"./iframe-DpOk1uds.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-CTi8FwOQ.js";import{C as d}from"./CartesianGrid-DAVR5GWw.js";import{X as c}from"./XAxis-B4h1fUQb.js";import{Y as y}from"./YAxis-CHbjJZdP.js";import{S as h}from"./Scatter-D-iToBu9.js";import{E as e}from"./ErrorBar-C7ty0pBx.js";import{T as u}from"./Tooltip-CB29FzWT.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bg0lOnn9.js";import"./zIndexSlice-DfFZSuZ3.js";import"./resolveDefaultProps-DPKLeAfk.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DaKARlXo.js";import"./index-dchfph7W.js";import"./index-QJBFeUJA.js";import"./axisSelectors-CwjGIVdp.js";import"./polarAxisSelectors-C3pXNYe3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D8uuI8CH.js";import"./index-Dh9UWSjL.js";import"./renderedTicksSlice-BCXgF-Xm.js";import"./index-CkqLOhor.js";import"./fillDefinitions-Cw_ce5HI.js";import"./CartesianChart-uevzGr_y.js";import"./chartDataContext-BZW64Ujk.js";import"./CategoricalChart-VUpH8vDm.js";import"./CartesianAxis-DqFPhETo.js";import"./tags-1ets24TJ.js";import"./Layer-Bxtcgvwy.js";import"./Text-CPk6yvrQ.js";import"./ZIndexLayer-C2x6ttZZ.js";import"./Label-CFwP1wSj.js";import"./types-DWibARJ5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-CCLQ4_ti.js";import"./activeStyles-DzrHxoPR.js";import"./useAnimationId-Dz-QwnEr.js";import"./Curve-T1eAvDsE.js";import"./step-B4pZ8usb.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CjdUwxVh.js";import"./Symbols-Cx-qYfjg.js";import"./symbol-CB4EnIrM.js";import"./ActiveShapeUtils-Bplg8ghV.js";import"./ErrorBarContext-ByqWTpmf.js";import"./SetGraphicalItem-YYwGglj9.js";import"./useEffectiveDataKey-lsKNUhT4.js";import"./CSSTransitionAnimate-6MJyCXE3.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DXts8bxc.js";import"./Rectangle-CsnSZN8d.js";import"./Sector-DgyTxi9i.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
