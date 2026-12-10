import{R as t}from"./iframe-eiwuS-G-.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CS62Ub-o.js";import{R as l}from"./zIndexSlice-K8lktIyL.js";import{C as x}from"./ComposedChart-Blvffqwg.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-D5w7OI4k.js";import{L as a}from"./Line-vnM4xQ6x.js";import{X as c}from"./XAxis-COBp0ta6.js";import{T as g}from"./Tooltip-CEIJh3xH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-wVhCKWfN.js";import"./get-DkFe6FfX.js";import"./Label-DE370Fx0.js";import"./Text-DszJS5uA.js";import"./ZIndexLayer-B1R2P-kc.js";import"./index-Dpg0ZOZM.js";import"./index-DHPzZhU4.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CeD5BhBM.js";import"./redux-toolkit.esm-fvDXqqBA.js";import"./axisSelectors-DNvo85Bi.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Baknzsjc.js";import"./tags-1ets24TJ.js";import"./Layer-BJNg3O-f.js";import"./types-CgxT86NL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DI5saaH-.js";import"./index-VDn1qscx.js";import"./index-D9cfwfgp.js";import"./RechartsWrapper-CtOKEOJo.js";import"./index-Ban1bYjp.js";import"./fillDefinitions-DmfJlNrY.js";import"./CartesianChart-DHFKT9fu.js";import"./chartDataContext-Z71RI9p3.js";import"./CategoricalChart-COQgXCrX.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DOdTyVM5.js";import"./Rectangle-Ch1UwM-V.js";import"./useAnimationId-DtrrQbeZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BV0geR-4.js";import"./tooltipContext-BrOFYcRh.js";import"./ErrorBarContext-BADiBCbY.js";import"./activeStyles-DWfgxWxH.js";import"./SetGraphicalItem-BQJTn6Ww.js";import"./getZIndexFromUnknown-BQKJ2Ggb.js";import"./useEffectiveDataKey-DWX8YxUr.js";import"./getRadiusAndStrokeWidthFromDot-1S2dA438.js";import"./Curve-1JPyLtxM.js";import"./step-CvTWWDZp.js";import"./path-BBMZd4YL.js";import"./ActivePoints-904shHIT.js";import"./Dot-Dh68BpQZ.js";import"./Symbols-5PpEwMt7.js";import"./symbol-DAYgarYJ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CQBBNn7y.js";import"./Sector-CVrWVnZV.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
