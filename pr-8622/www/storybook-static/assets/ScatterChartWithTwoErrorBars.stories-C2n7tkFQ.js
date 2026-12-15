import{R as r}from"./iframe-dYBgO_Iy.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-DApOk-YE.js";import{C as d}from"./CartesianGrid-FzGRtV17.js";import{X as c}from"./XAxis-DsX4ZXhM.js";import{Y as y}from"./YAxis-C9v02C4j.js";import{S as h}from"./Scatter-DInMydF0.js";import{E as e}from"./ErrorBar-C9deSZYb.js";import{T as u}from"./Tooltip-B0PKQ3TR.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C5Z_Ve5q.js";import"./zIndexSlice-4p5HS_po.js";import"./resolveDefaultProps-CpwkwYaZ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DlKHFfAs.js";import"./index-tCA4JWly.js";import"./index-Dpkpeymp.js";import"./axisSelectors-BmbZpWyf.js";import"./polarAxisSelectors-DK3fntwS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CRnwRvMx.js";import"./index-Ck7NfUXp.js";import"./renderedTicksSlice-BLz9KJXB.js";import"./index-BgtsyIa6.js";import"./fillDefinitions-Cy1dzaTX.js";import"./CartesianChart-D8YWhH9w.js";import"./chartDataContext-D2GHFbyt.js";import"./CategoricalChart-BjfwnvJF.js";import"./CartesianAxis-CnjRJJMy.js";import"./tags-1ets24TJ.js";import"./Layer-D_bWLTgy.js";import"./Text-CjNn0E8m.js";import"./ZIndexLayer-D5uR-9FC.js";import"./Label-CePTqmoN.js";import"./types-DADdezU5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-BK0Vct4E.js";import"./activeStyles-BKgL6wrs.js";import"./useAnimationId-Dxis5mv-.js";import"./Curve-DnMj-gtD.js";import"./step-gByv0TVF.js";import"./path-BBMZd4YL.js";import"./tooltipContext-C4el1OEo.js";import"./Symbols-Xz84Mwab.js";import"./symbol-sUDWFv_L.js";import"./ActiveShapeUtils-DW7w4DS9.js";import"./ErrorBarContext-DFSRcx8V.js";import"./SetGraphicalItem-DnjScGZk.js";import"./useEffectiveDataKey-CJN-7_jr.js";import"./CSSTransitionAnimate-DYMYoLbn.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CzyGitO1.js";import"./Rectangle-DVGVZ0p2.js";import"./Sector-CS2PgUl-.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
