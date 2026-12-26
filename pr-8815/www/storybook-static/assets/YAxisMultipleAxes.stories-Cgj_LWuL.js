import{R as t}from"./iframe-B5wG1DGO.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BdgW7t21.js";import{R as l}from"./zIndexSlice-BM200zDc.js";import{C as x}from"./ComposedChart-BUOSs-hr.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-vkVi59N3.js";import{L as a}from"./Line-BY6F4lc8.js";import{X as c}from"./XAxis-C8Db6NYA.js";import{T as g}from"./Tooltip-GRj5thmk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BaSANxdI.js";import"./get-DkFe6FfX.js";import"./Label-CaNWQqC0.js";import"./Text-eWp_mWh1.js";import"./ZIndexLayer-BSNLlyjO.js";import"./index-Qhu_1pLA.js";import"./index-bUMrhyZ4.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BXQ1dtKL.js";import"./redux-toolkit.esm-BtOZLqQ0.js";import"./axisSelectors-CKO7CUbO.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-35m535Pc.js";import"./tags-1ets24TJ.js";import"./Layer-BPxUxepr.js";import"./types-6k351zsd.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C36e-KjR.js";import"./index-CBsBZjPB.js";import"./index-D1_TVXRM.js";import"./RechartsWrapper-CL9iIAay.js";import"./index-BOrYv3rA.js";import"./fillDefinitions-CcG4_QtB.js";import"./CartesianChart-D29VpMv5.js";import"./chartDataContext-CieJVtGw.js";import"./CategoricalChart-CEIAQh29.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DO9xqNSu.js";import"./Rectangle-BNDZEr_s.js";import"./useAnimationId-CAkIchYa.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-zKj-fEko.js";import"./tooltipContext-C-zHGUk2.js";import"./ErrorBarContext-BQhomEbq.js";import"./activeStyles-CyAFJtGg.js";import"./SetGraphicalItem-B2v-n5Ay.js";import"./getZIndexFromUnknown-C-VZTr2l.js";import"./useEffectiveDataKey-DGa-17PP.js";import"./zoomAnimationRegistry-CHBHgBrD.js";import"./Curve-CR_t1Vdr.js";import"./step-DuTFZaa4.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Dro5yJcA.js";import"./Dot-CqUJJDaz.js";import"./Symbols-Ba0r_Io5.js";import"./symbol-Ditm2VKR.js";import"./useIsDotOffScreen-9fbH7tCR.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CVL1cjYM.js";import"./Sector-js99PFak.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
