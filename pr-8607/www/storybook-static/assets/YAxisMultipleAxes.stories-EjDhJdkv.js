import{R as t}from"./iframe-XS4B2g3a.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CehL9gsc.js";import{R as l}from"./zIndexSlice-C4iywRmo.js";import{C as x}from"./ComposedChart-BIMmyGCe.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CxlooUWp.js";import{L as a}from"./Line-BAts3yfj.js";import{X as c}from"./XAxis-DI5iCR6E.js";import{T as g}from"./Tooltip-DjOLmNEp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cd_RTWlE.js";import"./get-DkFe6FfX.js";import"./Label-eY9KIBG0.js";import"./Text-Jqds_VhH.js";import"./ZIndexLayer-CQ-T75kk.js";import"./index-Y9Rhs6rh.js";import"./index-BtgSxlWd.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-bpLVCk5r.js";import"./redux-toolkit.esm-D_-egrGa.js";import"./axisSelectors-Bdp0vA1p.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-yib7gb_K.js";import"./tags-1ets24TJ.js";import"./Layer-lpzpwqMR.js";import"./types-C0SV9NMN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B7bzkb46.js";import"./index-8c5WlgpL.js";import"./index-h2bMB0Xn.js";import"./RechartsWrapper-ZyHaY6GT.js";import"./index-iJW0u1vq.js";import"./fillDefinitions-BCkgSkxb.js";import"./CartesianChart-CziFnfJ6.js";import"./chartDataContext-wKuF9BEO.js";import"./CategoricalChart-CMqVDopo.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-NTIbzpIj.js";import"./Rectangle-BqAu19EB.js";import"./useAnimationId-SPTr1Zip.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-YfgdNiZD.js";import"./tooltipContext-B1UNUEWT.js";import"./ErrorBarContext-BmcUYtrH.js";import"./activeStyles-BEIHVCM-.js";import"./SetGraphicalItem-DfwV87hQ.js";import"./getZIndexFromUnknown-Cf20jf0h.js";import"./useEffectiveDataKey-GetV5F6X.js";import"./getMaxDotSize-oQYfiLsA.js";import"./Curve-CxtfRtNX.js";import"./step-BHLmQqSW.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CuCk68SB.js";import"./Dot-Ci2IfaZW.js";import"./Symbols-BxLDHhHW.js";import"./symbol-IVdEWpxK.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-3YiKyArD.js";import"./Sector-CAz3O7vk.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
