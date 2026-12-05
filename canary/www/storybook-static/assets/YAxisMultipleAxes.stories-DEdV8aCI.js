import{R as t}from"./iframe-CR_mcCfX.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-C0s_3pLA.js";import{R as l}from"./zIndexSlice-Dhwc0Z2w.js";import{C as x}from"./ComposedChart-qTEEY_xq.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C5bTHlMz.js";import{L as a}from"./Line-CxPNv4lx.js";import{X as c}from"./XAxis-CFAagNe3.js";import{T as g}from"./Tooltip-Bd_UQKcA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C671DHTY.js";import"./get-cmkoey9f.js";import"./Label-CJboekBr.js";import"./Text-KuYHcGmU.js";import"./ZIndexLayer-ClKWA6Le.js";import"./index-DUc49uKa.js";import"./index-CqntDMgy.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D60fwHvH.js";import"./redux-toolkit.esm-Chotl_Iu.js";import"./axisSelectors-CcjoELCa.js";import"./diverging-DU15QziJ.js";import"./CartesianAxis-BwLKRNBp.js";import"./Layer-CRIJ0DFL.js";import"./types-CcYFXYXb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DTnkwMNf.js";import"./index-DqjZ011Z.js";import"./index-DKvRy9jC.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-D3_sYcZy.js";import"./index-CzVEv2px.js";import"./fillDefinitions-C1lR_GlI.js";import"./CartesianChart-BJLGOx_5.js";import"./chartDataContext-CfQarzpj.js";import"./CategoricalChart-3xpfRX9h.js";import"./dataEntryStyles-Dflowiem.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-D9QMFB8I.js";import"./useAnimationId-BdxUM0ee.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BC7IwFq7.js";import"./tooltipContext-SH_UfU41.js";import"./ErrorBarContext-B7_eABe4.js";import"./activeStyles-B8X_yZn6.js";import"./SetGraphicalItem-D2joIyjr.js";import"./getZIndexFromUnknown-BaElXqli.js";import"./useEffectiveDataKey-Ciy6JbEL.js";import"./useZoomAwareAnimation-BZUQw5PE.js";import"./omit-C_SIeGHS.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CPJgSP3o.js";import"./Curve-Bo1E51NU.js";import"./step-OmlKUwtd.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BpKIu6KD.js";import"./Dot-Bx4pNH8-.js";import"./Symbols-Bw1GCRX-.js";import"./symbol-7NLt7Jde.js";import"./getUniqPayload-BpXkTL92.js";import"./uniqBy-HPRKW2FK.js";import"./iteratee-B9cWmnpE.js";import"./Cross-DY8WvE2g.js";import"./Sector-BmbqkIDa.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
