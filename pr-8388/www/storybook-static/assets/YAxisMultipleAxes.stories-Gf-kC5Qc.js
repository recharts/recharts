import{R as t}from"./iframe-Bhv6Ivh7.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Dslsy9w_.js";import{R as l}from"./zIndexSlice-BGSrxzSL.js";import{C as x}from"./ComposedChart-duUY7vTW.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-NLbRF1Ab.js";import{L as a}from"./Line-BCfLQO5O.js";import{X as c}from"./XAxis-Dcx-PX5p.js";import{T as g}from"./Tooltip-CHFu3Kno.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Tf2BE905.js";import"./get-cmkoey9f.js";import"./Label-vTO5h2mE.js";import"./Text-D09zj_Nf.js";import"./ZIndexLayer-DjHEC3xF.js";import"./index-C3D7TXBy.js";import"./index-CHwuv0yx.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cru3LNIP.js";import"./redux-toolkit.esm-BGvj3TY7.js";import"./axisSelectors-Dm9VYkR7.js";import"./diverging-DflXTVq6.js";import"./CartesianAxis-D0GMwyVk.js";import"./Layer-BbisCJki.js";import"./types-PXk-_FJK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DaEfy1Xx.js";import"./index-CeZtjNrb.js";import"./index-B9u6GPar.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-n7CwVPln.js";import"./index-4biOgprN.js";import"./fillDefinitions-Ny-dxqLg.js";import"./CartesianChart-dY9s-Snj.js";import"./chartDataContext-DGESNEbp.js";import"./CategoricalChart-CU7aXLtC.js";import"./dataEntryStyles-CXtKz3Gs.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Dve_VHES.js";import"./useAnimationId-ChmYqMUR.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-GVehEF75.js";import"./tooltipContext-DsQcwRcC.js";import"./ErrorBarContext-gGiA9tf6.js";import"./activeStyles-2a5MoTqI.js";import"./SetGraphicalItem-Dr1MNmyO.js";import"./getZIndexFromUnknown-B3Ud33HZ.js";import"./useEffectiveDataKey-CcQwfML6.js";import"./useZoomAwareAnimation-D5YwYzFV.js";import"./omit-B4yIrhTe.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BTS9pPd4.js";import"./Curve-Btivpzec.js";import"./step-BXPUqF_9.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B8E0qZ8o.js";import"./Dot-gvqvg3Ii.js";import"./Symbols-CMIaj3RX.js";import"./symbol-Cg9NAZdQ.js";import"./getUniqPayload-CFSTuOwk.js";import"./uniqBy-Bj8GhknM.js";import"./iteratee-CPFGkPSJ.js";import"./Cross-iJEzdWhk.js";import"./Sector-BNi_y7qg.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
