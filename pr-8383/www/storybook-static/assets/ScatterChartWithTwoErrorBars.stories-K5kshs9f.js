import{R as r}from"./iframe-CnHBErZP.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-DpC_wypP.js";import{C as d}from"./CartesianGrid-B35d4STX.js";import{X as c}from"./XAxis-D5G7_rSG.js";import{Y as y}from"./YAxis-D3JoOyU-.js";import{S as h}from"./Scatter-BCfT4jBw.js";import{E as e}from"./ErrorBar-BHR6_wLy.js";import{T as u}from"./Tooltip-DqEVoetp.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BsOIxC0T.js";import"./zIndexSlice-D8bRGdqu.js";import"./resolveDefaultProps-DFuZL2FR.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B0TdJgHx.js";import"./index-C0wEowCW.js";import"./index-Igi17d_M.js";import"./axisSelectors-CPEkDDl9.js";import"./polarAxisSelectors-CFlGBGns.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BN4FGTtD.js";import"./index-DKAiSXlQ.js";import"./index-ZhcGyP8v.js";import"./renderedTicksSlice-CeoIg3_0.js";import"./index-BE9_dK_V.js";import"./fillDefinitions-D8DiO8sh.js";import"./CartesianChart-Cw7BBLV6.js";import"./chartDataContext-cqu8cDje.js";import"./CategoricalChart-DEovEIRw.js";import"./CartesianAxis-CiI3ApCM.js";import"./Layer-gGVSn6_D.js";import"./Text-BLVvkBGv.js";import"./ZIndexLayer-B1gQQKU0.js";import"./Label-DBO28X7V.js";import"./types-DeXIhCLj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-B80gy-7p.js";import"./activeStyles-CdT17Vc2.js";import"./useAnimationId-D7i8gVLi.js";import"./Curve-DlR6rGE8.js";import"./step-ByHZyFYS.js";import"./path-BBMZd4YL.js";import"./tooltipContext-B2jali06.js";import"./Symbols-aPwTak1X.js";import"./symbol-OLhKE67T.js";import"./ActiveShapeUtils-BglqV0BD.js";import"./ErrorBarContext-D-3fIrTf.js";import"./SetGraphicalItem-BLFArc4k.js";import"./useEffectiveDataKey-Br8WJoO1.js";import"./useZoomAwareAnimation-C9mZoGjB.js";import"./CSSTransitionAnimate-CfIKjN8Z.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-DzKQVG1O.js";import"./uniqBy-C6QbutsO.js";import"./iteratee-CGcbAvHF.js";import"./isArguments-D_mRQkS-.js";import"./Cross-EBHRKDb2.js";import"./Rectangle-DFFEcJSB.js";import"./Sector-kLZTWH9w.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
