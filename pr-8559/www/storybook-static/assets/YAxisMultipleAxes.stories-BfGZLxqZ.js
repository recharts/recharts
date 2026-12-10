import{R as t}from"./iframe-CRcOPndz.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CF8LERvk.js";import{R as l}from"./zIndexSlice-E-NBtWRb.js";import{C as x}from"./ComposedChart-Bh1tKAZP.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar--ybx_cfd.js";import{L as a}from"./Line-4Kq5tcwt.js";import{X as c}from"./XAxis-BZ8YWTvn.js";import{T as g}from"./Tooltip-Dy-Xy7ct.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CiALNuAM.js";import"./get-DkFe6FfX.js";import"./Label-Bgob1Obc.js";import"./Text-CI_IsRtu.js";import"./ZIndexLayer-DzHyeAlv.js";import"./index-ynIGpIVr.js";import"./index-B6Is_bap.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Ds_-SnIZ.js";import"./redux-toolkit.esm-Cz8fGDm0.js";import"./axisSelectors-Cdumai8d.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-C2WTVWDc.js";import"./tags-1ets24TJ.js";import"./Layer-z1eH24_r.js";import"./types-DFkFDlHZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ClxUjj1q.js";import"./index-DVicNxsl.js";import"./index-D6JbMjpb.js";import"./RechartsWrapper-Cs9HoAt_.js";import"./index-DckI20Gt.js";import"./fillDefinitions-BoOg7abR.js";import"./CartesianChart-BU9PZ8gK.js";import"./chartDataContext-CkgdWxLy.js";import"./CategoricalChart-CqCoIvYa.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CL-kIqqf.js";import"./Rectangle-D3CjhytI.js";import"./useAnimationId-mJKbDU_l.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-uwWTF8k5.js";import"./tooltipContext-CPWwLnnZ.js";import"./ErrorBarContext-BcJ-oHVN.js";import"./activeStyles-DTcfMcOX.js";import"./SetGraphicalItem-BGNdcXkB.js";import"./getZIndexFromUnknown-7AEFfWjg.js";import"./useEffectiveDataKey-YfX4cK1J.js";import"./getRadiusAndStrokeWidthFromDot-DQ0xMcUd.js";import"./Curve-BibLWTYT.js";import"./step-CVD9dObu.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B7YpUsQW.js";import"./Dot-Dxb7HHde.js";import"./Symbols-BXENQ6zr.js";import"./symbol-DY4ENszU.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dr9ncXFN.js";import"./Sector-D5sLyexe.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
