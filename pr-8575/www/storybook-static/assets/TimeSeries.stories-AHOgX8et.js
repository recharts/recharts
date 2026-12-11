import{R as e}from"./iframe-4f-HFhlM.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-og0b5jSx.js";import{R as h}from"./zIndexSlice-drPmQnrg.js";import{C as g}from"./ComposedChart-BLS2Aus0.js";import{L as x}from"./Line-BNRX8ri6.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-DuGasUnd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DacfeUZu.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-DLWd-Zt-.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-BsJcpSxt.js";import"./index-CeGp_-pT.js";import"./index-DX-ld6XH.js";import"./Layer-D_1A07Nk.js";import"./Text-D71TzYZQ.js";import"./ZIndexLayer-D-TJMJ-r.js";import"./Label-BiFEraMA.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-QV0CrjkS.js";import"./types-B5wgVtcJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DtNMbEC3.js";import"./index-VGCAuFiR.js";import"./index-93QH3YGy.js";import"./axisSelectors-DmtGRrY-.js";import"./RechartsWrapper-u5kpO-su.js";import"./index-CksMd-09.js";import"./fillDefinitions-B1tpgbHE.js";import"./CartesianChart-BsiS_Jj5.js";import"./chartDataContext-C19MtRPO.js";import"./CategoricalChart-Drz8Ce9c.js";import"./getRadiusAndStrokeWidthFromDot-DCMaNEYD.js";import"./Curve-2kKnA95A.js";import"./step-B4oZuCXq.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DZpUzi2C.js";import"./dataEntryStyles-DYKNxdkM.js";import"./ActivePoints-DPb5-0ob.js";import"./Dot-BerVss0g.js";import"./activeStyles-D2t55v_i.js";import"./Symbols-DXj4VI75.js";import"./symbol-joxTVR-o.js";import"./ErrorBarContext-R14U8pdj.js";import"./SetGraphicalItem-DII3n6sf.js";import"./ActiveShapeUtils-BsghpWA3.js";import"./useEffectiveDataKey-DEsdYQ8Y.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-J9XjlmzG.js";import"./Rectangle-DJn4HGhq.js";import"./util-Dxo8gN5i.js";import"./Sector-9ppjZPUw.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
