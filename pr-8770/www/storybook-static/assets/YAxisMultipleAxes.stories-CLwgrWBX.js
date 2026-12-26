import{R as t}from"./iframe-DlWB1v4k.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CIhpyfjg.js";import{R as l}from"./zIndexSlice-BRW5onMq.js";import{C as x}from"./ComposedChart-DztJoRav.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DA8BlkMf.js";import{L as a}from"./Line-CKzxWq3Y.js";import{X as c}from"./XAxis-DW-1l9SP.js";import{T as g}from"./Tooltip-CI9ul9jD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQqGtGbV.js";import"./get-DkFe6FfX.js";import"./Label-BEUUbKBP.js";import"./Text-DStVJ364.js";import"./ZIndexLayer-BJwYy5bj.js";import"./index-BY59mnn_.js";import"./index-OojxuZAt.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bdt5c_Fz.js";import"./redux-toolkit.esm-C_mv3BIc.js";import"./axisSelectors-BuGm_Gcs.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CV8naIyJ.js";import"./tags-1ets24TJ.js";import"./Layer-Dpv8k6Uw.js";import"./types-O4HgPabc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CAZggi0K.js";import"./index-BJ-bgUEk.js";import"./index-BeFf8sxG.js";import"./RechartsWrapper-BcQ5RZhY.js";import"./index-BHienPro.js";import"./fillDefinitions-C9GNyTIe.js";import"./CartesianChart-Dw8ax5lo.js";import"./chartDataContext-DosgYC3P.js";import"./CategoricalChart-yQszKfhx.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CFE5M_iT.js";import"./Rectangle-CnKAAl2g.js";import"./useAnimationId-B9fIukM1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bjr47VyY.js";import"./tooltipContext-vR-8IwcK.js";import"./ErrorBarContext-COf0ZHLB.js";import"./activeStyles-CP861KzQ.js";import"./SetGraphicalItem-BCBs6IJg.js";import"./getZIndexFromUnknown-DYPTmkHl.js";import"./useEffectiveDataKey-BdOr0LIr.js";import"./Curve-CJ9tktdp.js";import"./step-BlyAd3VL.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D89up-O2.js";import"./Dot-B9nIFCv7.js";import"./Symbols-ChLBD17Z.js";import"./symbol-pmpC0Uy8.js";import"./useIsDotOffScreen-Ku8qrP_L.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-FwV8weaz.js";import"./Sector-B30btUxs.js";const Kt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Mt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Mt as __namedExportsOrder,Kt as default};
