import{R as r}from"./iframe-zN14JrNE.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-DuERm6yT.js";import{C as d}from"./CartesianGrid-D-QMWhEr.js";import{X as c}from"./XAxis-6c-6Fx1r.js";import{Y as y}from"./YAxis-B14TZKBY.js";import{S as h}from"./Scatter-D5QQ7Dwn.js";import{E as e}from"./ErrorBar-CP4gIpD6.js";import{T as u}from"./Tooltip-Bdi8IERU.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CxyVY5Sf.js";import"./zIndexSlice-OhZdp9Nr.js";import"./resolveDefaultProps-DN8Q4a0S.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-iaS6tUfF.js";import"./index-CgkVAarX.js";import"./index-B6YgcAmF.js";import"./axisSelectors-rvfV3LgQ.js";import"./polarAxisSelectors-Bunr2M5f.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DNHO_Sdj.js";import"./index-DaTFpj1P.js";import"./renderedTicksSlice-hFEcgiaK.js";import"./index-Bj6dmn0v.js";import"./fillDefinitions-lMOEArmz.js";import"./CartesianChart-Cv26Wwnx.js";import"./chartDataContext-DAMOtxbX.js";import"./CategoricalChart-kTp0c58-.js";import"./CartesianAxis-CkDlzfzr.js";import"./tags-1ets24TJ.js";import"./Layer-CkSQeF9K.js";import"./Text-CQDqo5PC.js";import"./ZIndexLayer-CZAReSIy.js";import"./Label-CMMhgTcs.js";import"./types-s5GvO1EN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-DDDTDgOu.js";import"./activeStyles-D8KZ5dTW.js";import"./useAnimationId-DBmrxtDl.js";import"./Curve-D74xf04_.js";import"./step-GpkvzVNw.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DZvKbOzC.js";import"./Symbols-CR5ovuny.js";import"./symbol-B0IPbJZN.js";import"./ActiveShapeUtils-D9wc2kwz.js";import"./ErrorBarContext-C50I6CaZ.js";import"./SetGraphicalItem-C7be782Q.js";import"./useEffectiveDataKey-CQ5H4exv.js";import"./CSSTransitionAnimate-Dtb-FWHg.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bw3-8M5T.js";import"./Rectangle-Dc974r7R.js";import"./Sector-Ds5XGR2n.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
