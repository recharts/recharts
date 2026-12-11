import{R as t}from"./iframe-4f-HFhlM.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DOgKh653.js";import{R as l}from"./zIndexSlice-drPmQnrg.js";import{C as x}from"./ComposedChart-BLS2Aus0.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DvLTMPPg.js";import{L as a}from"./Line-BNRX8ri6.js";import{X as c}from"./XAxis-og0b5jSx.js";import{T as g}from"./Tooltip-DuGasUnd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DacfeUZu.js";import"./get-DkFe6FfX.js";import"./Label-BiFEraMA.js";import"./Text-D71TzYZQ.js";import"./ZIndexLayer-D-TJMJ-r.js";import"./index-CeGp_-pT.js";import"./index-DX-ld6XH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-QV0CrjkS.js";import"./redux-toolkit.esm-BsJcpSxt.js";import"./axisSelectors-DmtGRrY-.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DLWd-Zt-.js";import"./tags-1ets24TJ.js";import"./Layer-D_1A07Nk.js";import"./types-B5wgVtcJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DtNMbEC3.js";import"./index-VGCAuFiR.js";import"./index-93QH3YGy.js";import"./RechartsWrapper-u5kpO-su.js";import"./index-CksMd-09.js";import"./fillDefinitions-B1tpgbHE.js";import"./CartesianChart-BsiS_Jj5.js";import"./chartDataContext-C19MtRPO.js";import"./CategoricalChart-Drz8Ce9c.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DYKNxdkM.js";import"./Rectangle-DJn4HGhq.js";import"./useAnimationId-DZpUzi2C.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BsghpWA3.js";import"./tooltipContext-DnkCYnUs.js";import"./ErrorBarContext-R14U8pdj.js";import"./activeStyles-D2t55v_i.js";import"./SetGraphicalItem-DII3n6sf.js";import"./getZIndexFromUnknown-C3wrn-zf.js";import"./useEffectiveDataKey-DEsdYQ8Y.js";import"./getRadiusAndStrokeWidthFromDot-DCMaNEYD.js";import"./Curve-2kKnA95A.js";import"./step-B4oZuCXq.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DPb5-0ob.js";import"./Dot-BerVss0g.js";import"./Symbols-DXj4VI75.js";import"./symbol-joxTVR-o.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-J9XjlmzG.js";import"./Sector-9ppjZPUw.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
