import{R as t}from"./iframe-CwsNxmqp.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DhwDMNAF.js";import{R as l}from"./zIndexSlice-Bet5-533.js";import{C as x}from"./ComposedChart-DiqMLOvv.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DdkQuqR3.js";import{L as a}from"./Line-WIBNnRXe.js";import{X as c}from"./XAxis-kKshXMy2.js";import{T as g}from"./Tooltip-BFMwN2Vy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BEGYkCFm.js";import"./get-DkFe6FfX.js";import"./Label-DMOA6Iyl.js";import"./Text-DGU9orW5.js";import"./ZIndexLayer-Dy_CANhi.js";import"./index-CW9TbRYx.js";import"./index-DCwtMkIS.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D_4dMlMn.js";import"./redux-toolkit.esm-CSX9O_lf.js";import"./axisSelectors-Bu-3ZX6A.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Do7B4yow.js";import"./tags-1ets24TJ.js";import"./Layer-Bg0vYxu6.js";import"./types-D6UJqyje.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D9foTX8b.js";import"./index-DUGRH3z5.js";import"./index-DnvgSXjb.js";import"./RechartsWrapper-DJ0P2tTj.js";import"./index-CCwEp19N.js";import"./fillDefinitions-BdDgrdoh.js";import"./CartesianChart-CUWXOcvB.js";import"./chartDataContext-qPuo3vAH.js";import"./CategoricalChart-BXXl57wF.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-z69TdEBw.js";import"./Rectangle-Ocv3yJmM.js";import"./useAnimationId-B4HEqzid.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Rw7S46wD.js";import"./tooltipContext-B-u05z0A.js";import"./ErrorBarContext-CXxAPTUO.js";import"./activeStyles-C1bgIfGu.js";import"./SetGraphicalItem-DaKZDFzT.js";import"./getZIndexFromUnknown-f2bJ7-vf.js";import"./useEffectiveDataKey-D4zvs68Z.js";import"./useIsDotOffScreen-vBqfqfug.js";import"./Curve-DWqCfJ8H.js";import"./step-BZ3SiQKt.js";import"./path-BBMZd4YL.js";import"./ActivePoints-adm9R9Wu.js";import"./Dot-BW7UQRIy.js";import"./Symbols-CqTf_PmT.js";import"./symbol-XPWVkGlk.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-mqDenWkb.js";import"./Sector-TrTkAVq1.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
